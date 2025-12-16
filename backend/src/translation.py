from google.cloud import translate_v2 as translate
import os

# Set the GOOGLE_APPLICATION_CREDENTIALS environment variable
# TODO: Ensure this is set securely in production
# os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = "path/to/your/credentials.json"

translate_client = translate.Client()

def translate_text(text: str, target_language: str = "ur"):
    if isinstance(text, bytes):
        text = text.decode("utf-8")

    result = translate_client.translate(text, target_language=target_language)
    return result["translatedText"]
