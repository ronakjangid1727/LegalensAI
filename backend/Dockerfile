# Use an official Python runtime as a parent image
# THIS IS THE FIX: We are upgrading from python:3.9 to python:3.11
FROM python:3.11-slim

# Set the working directory in the container
WORKDIR /app

# Install poppler-utils (for pdf2image) and build-essential (for other libraries)
RUN apt-get update && apt-get install -y poppler-utils build-essential

# Copy the dependencies file to the working directory
COPY requirements.txt .

# Install any needed packages specified in requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of your app's source code from your host to your image filesystem.
COPY . .

# Run the app. Gunicorn is a production-ready server.
# It listens on port 8080, which Cloud Run expects.
CMD ["gunicorn", "--bind", "0.0.0.0:8080", "main:app"]