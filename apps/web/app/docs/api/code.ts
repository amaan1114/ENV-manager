// The code shown on the HTTP API page. String.raw keeps backslashes as written.
const api = "https://api-keynest.devclubxnst.com";

const python = String.raw`# keynest.py
import base64
import json
import os
import urllib.request

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from dotenv import load_dotenv

API = "${api}"


def call(path, body=None, token=None):
    headers = {"Content-Type": "application/json", "User-Agent": "keynest-client"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = json.dumps(body).encode() if body else None
    request = urllib.request.Request(API + path, data=data, headers=headers)
    with urllib.request.urlopen(request, timeout=10) as response:
        return json.load(response)["data"]


def load_env():
    load_dotenv()

    # 1. Get a token.
    credentials = {
        "clientId": os.environ["KEYNEST_CLIENT_ID"],
        "clientSecret": os.environ["KEYNEST_CLIENT_SECRET"],
    }
    token = call("/machines/token", body=credentials)["token"]

    # 2. Get the encrypted secrets.
    secrets = call("/secrets/machine", token=token)

    # 3. Decrypt each one and put it in the environment.
    pem = os.environ["PRIVATE_KEY"].replace("\\n", "\n")
    private_key = serialization.load_pem_private_key(pem.encode(), password=None)
    oaep = padding.OAEP(
        mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None
    )

    for name, value in secrets.items():
        parts = [base64.b64decode(part) for part in value.split(".")]
        wrapped_key, iv, auth_tag, ciphertext = parts
        aes_key = private_key.decrypt(wrapped_key, oaep)
        # This library expects the auth tag at the end of the ciphertext.
        plaintext = AESGCM(aes_key).decrypt(iv, ciphertext + auth_tag, None)
        os.environ[name] = plaintext.decode()`;

const pythonUse = String.raw`# app.py
import os

from keynest import load_env

load_env()

# Import code that reads your secrets only after load_env().
print("configured" if os.getenv("DATABASE_URL") else "missing")`;

const go = String.raw`// keynest.go
package main

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

var api = "${api}"

// call sends a request and reads the "data" field of the reply into out.
func call(method, path, token string, body []byte, out any) error {
	request, err := http.NewRequest(method, api+path, bytes.NewReader(body))
	if err != nil {
		return err
	}
	request.Header.Set("Content-Type", "application/json")
	if token != "" {
		request.Header.Set("Authorization", "Bearer "+token)
	}

	client := &http.Client{Timeout: 10 * time.Second}
	response, err := client.Do(request)
	if err != nil {
		return err
	}
	defer response.Body.Close()

	var reply struct {
		Message string
		Data    json.RawMessage
	}
	if err := json.NewDecoder(response.Body).Decode(&reply); err != nil {
		return err
	}
	if response.StatusCode != http.StatusOK {
		return fmt.Errorf("keynest: %s", reply.Message)
	}
	return json.Unmarshal(reply.Data, out)
}

func decrypt(key *rsa.PrivateKey, value string) (string, error) {
	var parts [][]byte
	for _, text := range strings.Split(value, ".") {
		part, err := base64.StdEncoding.DecodeString(text)
		if err != nil {
			return "", err
		}
		parts = append(parts, part)
	}
	if len(parts) != 4 {
		return "", errors.New("keynest: unexpected secret format")
	}
	wrappedKey, iv, authTag, ciphertext := parts[0], parts[1], parts[2], parts[3]

	aesKey, err := rsa.DecryptOAEP(sha256.New(), nil, key, wrappedKey, nil)
	if err != nil {
		return "", err
	}
	block, err := aes.NewCipher(aesKey)
	if err != nil {
		return "", err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}
	plaintext, err := gcm.Open(nil, iv, append(ciphertext, authTag...), nil)
	return string(plaintext), err
}

func loadEnv() error {
	_ = godotenv.Load() // .env is optional on a server

	// 1. Get a token.
	credentials, err := json.Marshal(map[string]string{
		"clientId":     os.Getenv("KEYNEST_CLIENT_ID"),
		"clientSecret": os.Getenv("KEYNEST_CLIENT_SECRET"),
	})
	if err != nil {
		return err
	}
	var auth struct{ Token string }
	if err := call("POST", "/machines/token", "", credentials, &auth); err != nil {
		return err
	}

	// 2. Get the encrypted secrets.
	var secrets map[string]string
	if err := call("GET", "/secrets/machine", auth.Token, nil, &secrets); err != nil {
		return err
	}

	// 3. Decrypt each one and put it in the environment.
	text := strings.ReplaceAll(os.Getenv("PRIVATE_KEY"), "\\n", "\n")
	block, _ := pem.Decode([]byte(text))
	if block == nil {
		return errors.New("keynest: PRIVATE_KEY is not a PEM key")
	}
	parsed, err := x509.ParsePKCS8PrivateKey(block.Bytes)
	if err != nil {
		return err
	}
	key, ok := parsed.(*rsa.PrivateKey)
	if !ok {
		return errors.New("keynest: PRIVATE_KEY is not an RSA key")
	}

	for name, value := range secrets {
		plaintext, err := decrypt(key, value)
		if err != nil {
			return fmt.Errorf("keynest: could not decrypt %s: %w", name, err)
		}
		if err := os.Setenv(name, plaintext); err != nil {
			return err
		}
	}
	return nil
}`;

const goUse = String.raw`// main.go
package main

import (
	"fmt"
	"log"
	"os"
)

func main() {
	if err := loadEnv(); err != nil {
		log.Fatal(err)
	}
	fmt.Println("configured:", os.Getenv("DATABASE_URL") != "")
}`;

const rust = String.raw`// src/keynest.rs
use std::{env, error::Error};

use aes_gcm::{aead::Aead, Aes256Gcm, KeyInit, Nonce};
use base64::{engine::general_purpose::STANDARD, Engine};
use rsa::{pkcs8::DecodePrivateKey, Oaep, RsaPrivateKey};
use serde_json::{json, Value};
use sha2::Sha256;

const API: &str = "${api}";

pub fn load_env() -> Result<(), Box<dyn Error>> {
    dotenvy::dotenv().ok(); // .env is optional on a server

    // 1. Get a token.
    let reply: Value = ureq::post(format!("{API}/machines/token"))
        .send_json(json!({
            "clientId": env::var("KEYNEST_CLIENT_ID")?,
            "clientSecret": env::var("KEYNEST_CLIENT_SECRET")?,
        }))?
        .body_mut()
        .read_json()?;
    let token = reply["data"]["token"].as_str().ok_or("no token")?;

    // 2. Get the encrypted secrets.
    let reply: Value = ureq::get(format!("{API}/secrets/machine"))
        .header("Authorization", format!("Bearer {token}"))
        .call()?
        .body_mut()
        .read_json()?;
    let secrets = reply["data"].as_object().ok_or("no secrets")?;

    // 3. Decrypt each one and put it in the environment.
    let pem = env::var("PRIVATE_KEY")?.replace("\\n", "\n");
    let private_key = RsaPrivateKey::from_pkcs8_pem(&pem)?;

    for (name, value) in secrets {
        let parts = value
            .as_str()
            .ok_or("unexpected secret format")?
            .split('.')
            .map(|part| STANDARD.decode(part))
            .collect::<Result<Vec<_>, _>>()?;
        let [wrapped_key, iv, auth_tag, ciphertext] = parts.as_slice() else {
            return Err("unexpected secret format".into());
        };

        let aes_key = private_key.decrypt(Oaep::new::<Sha256>(), wrapped_key)?;
        // This library expects the auth tag at the end of the ciphertext.
        let sealed = [ciphertext.as_slice(), auth_tag].concat();
        let plaintext = Aes256Gcm::new_from_slice(&aes_key)?
            .decrypt(Nonce::from_slice(iv), sealed.as_slice())
            .map_err(|_| format!("could not decrypt {name}"))?;

        // Safe only while no other threads are running: call load_env() first.
        unsafe { env::set_var(name, String::from_utf8(plaintext)?) };
    }
    Ok(())
}`;

const rustUse = String.raw`// src/main.rs
mod keynest;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    keynest::load_env()?;
    // Start threads and async runtimes only after load_env().
    println!("configured: {}", std::env::var("DATABASE_URL").is_ok());
    Ok(())
}`;

export const languages = [
  {
    name: "Python",
    blocks: [
      ["terminal", "pip install cryptography python-dotenv"],
      ["keynest.py", python],
      ["app.py", pythonUse],
    ],
  },
  {
    name: "Go",
    blocks: [
      ["terminal", "go get github.com/joho/godotenv"],
      ["keynest.go", go],
      ["main.go", goUse],
    ],
  },
  {
    name: "Rust",
    blocks: [
      [
        "terminal",
        "cargo add ureq --features json\ncargo add serde_json rsa@0.9 sha2@0.10 aes-gcm@0.10 base64 dotenvy",
      ],
      ["src/keynest.rs", rust],
      ["src/main.rs", rustUse],
    ],
  },
];
