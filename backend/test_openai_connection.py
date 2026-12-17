
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env
load_dotenv()

# Create the OpenAI client
client = OpenAI()

# Send a prompt to the AI model
response = client.responses.create(
    model="gpt-6.3-astra",
    input="Explain what FastAPI is in two simple sentences."
)

# Display the AI-generated response
print(response.output_text)
