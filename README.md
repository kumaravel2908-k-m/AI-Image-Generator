# AI Image Generator

An **AI-powered image generation web application** built using **Python, Flask, JavaScript, HTML, CSS, and the Hugging Face Inference API**. The application allows users to enter text prompts and generate AI-created images through a simple and responsive web interface.

## 🚀 Live Demo

https://ai-image-generator-uehi.onrender.com

## 💻 GitHub Repository

https://github.com/kumaravel2908-k-m/AI-Image-Generator

## ✨ Features

- 🤖 AI-powered image generation
- 📝 Text prompt input system
- 🖼️ AI-generated image output
- 🔍 Image preview section
- 📥 Download generated image option
- ⏳ Loading animation while generating images
- ⚠️ Prompt validation
- 🔄 Error handling for failed requests
- 📱 Responsive and clean user interface
- 🖼️ Image History using browser `localStorage`
- 🔄 Image history persists after browser refresh
- 🔐 API token protected using environment variables
- 🌐 Deployed online using Render

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Python
- Flask

### AI Integration

- Hugging Face Inference API
- FLUX.1-schnell

### Libraries

- Pillow
- python-dotenv
- huggingface_hub

### Tools & Deployment

- Git
- GitHub
- Render
- PyCharm

## 📁 Project Structure

```text
AI-Image-Generator/
│
├── app.py
├── requirements.txt
├── .gitignore
├── README.md
│
├── screenshots/
│   ├── homepage.png
│   ├── generated-image.png
│   ├── image-history.png
│   └── deployment.png
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── script.js
```

## ⚙️ How It Works

1. The user enters a text prompt in the image generator interface.
2. JavaScript captures and validates the prompt.
3. The frontend sends the prompt to the Flask `/generate` endpoint using a `POST` request.
4. Flask receives the JSON request.
5. The prompt is sent to the Hugging Face Inference API.
6. The FLUX.1-schnell AI model generates the image.
7. Pillow is used to process the generated image.
8. Flask saves the generated image.
9. Flask returns the image URL to the browser.
10. JavaScript displays the generated image.
11. The user can download the generated image.
12. The image URL is stored in browser `localStorage`.
13. The generated image is added to the Image History section.

## 🔑 Environment Variable Setup

The Hugging Face API token is **not stored directly in the source code**.

Create a `.env` file in the project root:

```text
HF_TOKEN=your_hugging_face_token_here
```

Replace `your_hugging_face_token_here` with your own Hugging Face API token.

**Never upload your actual API token to GitHub.**

The `.env` file is included in `.gitignore`.

## 📦 Installation

### 1. Clone the repository

```bash
git clone https://github.com/kumaravel2908-k-m/AI-Image-Generator.git
```

### 2. Open the project

```bash
cd AI-Image-Generator
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

**Windows:**

```bash
.venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure the API token

Create a `.env` file and add:

```text
HF_TOKEN=your_hugging_face_token_here
```

### 7. Run the application

```bash
python app.py
```

Open the application in your browser:

```text
http://127.0.0.1:5000
```

## 🌐 Deployment

The application is deployed using **Render**.

The deployed application is available at:

https://ai-image-generator-uehi.onrender.com

The Hugging Face API token is configured as an environment variable on the hosting platform instead of being exposed in the GitHub repository.

## 📸 Screenshots

### Homepage

![AI Image Generator Homepage](screenshots/homepage.png)

### Generated Image

![AI Generated Image](screenshots/Generated-image.png)

### Image History

![Image History](screenshots/Image-History.png)

### Deployment

![Render Deployment](screenshots/deployment.png)

> The screenshots demonstrate the application interface, AI image generation, Image History feature, and the deployed application.

## 📚 What I Learned

Through this project, I learned how to:

- Build a web application using Flask.
- Create a responsive frontend using HTML and CSS.
- Connect a JavaScript frontend with a Python backend.
- Send and receive JSON data using HTTP requests.
- Use JavaScript `fetch()` for asynchronous communication.
- Handle POST requests in Flask.
- Integrate an external AI image generation API.
- Work with the Hugging Face Inference API.
- Generate images using an AI model.
- Use Pillow for image processing.
- Save generated images using Flask.
- Implement client-side image history using `localStorage`.
- Validate user input using JavaScript.
- Handle API and application errors.
- Protect API tokens using environment variables.
- Use Git and GitHub for version control.
- Deploy a Flask application using Render.
- Configure environment variables on a deployment platform.

## 🔒 Security

- API tokens are stored using environment variables.
- `.env` is excluded from Git using `.gitignore`.
- `.venv/` is excluded from Git.
- `.idea/` is excluded from Git.
- Generated PNG files are excluded from Git.
- No private API credentials are included in the GitHub repository.

## 🎯 Future Improvements

Possible future enhancements include:

- 🎨 Multiple image generation styles
- 🌙 Dark mode
- 🖼️ Advanced image gallery
- 👤 User authentication
- 🗄️ Database-based image history
- 🗑️ Delete image history
- ☁️ Cloud image storage
- 📤 Image sharing
- ⚙️ Image resolution selection
- 🖌️ Advanced image generation controls

## 📊 Project Status

### ✅ Completed

The AI Image Generator has been successfully developed, tested, deployed, and documented.

### Completed Components

- ✅ Attractive homepage/UI
- ✅ Text prompt input system
- ✅ AI-generated image output
- ✅ Image preview section
- ✅ Download generated image
- ✅ Responsive design
- ✅ Prompt validation
- ✅ Loading animation
- ✅ Error handling
- ✅ Image History bonus feature
- ✅ Browser refresh persistence
- ✅ Hugging Face API integration
- ✅ Git version control
- ✅ GitHub repository
- ✅ Render deployment
- ✅ Environment variable configuration
- ✅ Screenshots
- ✅ Project documentation

### Deployment Status

**Live and working**

Live URL:

https://ai-image-generator-uehi.onrender.com

## 👨‍💻 Author

**Kumaravel K M**

B.Tech – Information Technology

This project was developed as part of an internship project to gain practical experience in **Python, Flask, AI API integration, JavaScript, GitHub, and deployment**.