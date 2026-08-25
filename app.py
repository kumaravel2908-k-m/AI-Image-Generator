import os
from uuid import uuid4

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request
from huggingface_hub import InferenceClient

load_dotenv()

app = Flask(__name__)

HF_TOKEN = os.getenv("HF_TOKEN")

client = InferenceClient(
    api_key=HF_TOKEN
)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate_image():

    data = request.get_json()
    prompt = data.get("prompt", "").strip()

    if not prompt:
        return jsonify({
            "error": "Please enter a prompt."
        }), 400

    if not HF_TOKEN:
        return jsonify({
            "error": "Hugging Face token is missing."
        }), 500

    try:

        image = client.text_to_image(
            prompt=prompt,
            model="black-forest-labs/FLUX.1-schnell"
        )

        filename = f"{uuid4().hex}.png"

        image_path = os.path.join(
            "static",
            filename
        )

        image.save(image_path)

        return jsonify({
            "image_url": f"/static/{filename}"
        })

    except Exception as error:

        print("Image generation error:", error)

        return jsonify({
            "error": "Image generation failed. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)