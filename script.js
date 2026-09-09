/* =============================
   Global Utility Functions
============================= */

// Dummy logout
function logout() {
  alert("You have been logged out!");
  window.location.href = "index.html";
}

// Toggle settings
function showSettings() {
  window.location.href = "settings.html";
}

/* =============================
   Dashboard → Concept Linking
============================= */
function openConcept(topic) {
  window.location.href = `concept.html?topic=${topic}`;
}

/* =============================
   Concept Page Logic
============================= */
document.addEventListener("DOMContentLoaded", () => {
  const conceptPage = document.getElementById("concept-page");
  if (!conceptPage) return; // Only run if on concept.html

  const concepts = {
    "cell": {
      title: "Cell Structure",
      description: "Explore the building blocks of life with interactive 3D models of animal and plant cells.",
      icon: "fas fa-microscope",
      model: "models/cell.glb"
    },
    "dna": {
      title: "DNA & Genetics",
      description: "Unravel the mysteries of genetics with our interactive DNA model and inheritance simulations.",
      icon: "fas fa-dna",
      model: "models/dna.glb"
    },
    "human-brain": {
      title: "Human Brain",
      description: "Discover the complexities of the human brain with our detailed 3D model and functional areas.",
      icon: "fas fa-brain",
      model: "models/brain.glb"
    },
    "human-heart": {
      title: "Human Heart",
      description: "Explore the human cardiovascular system with our beating heart model and blood flow simulation.",
      icon: "fas fa-heart",
      model: "models/heart.glb"
    }
  };

  // Get topic from URL
  const params = new URLSearchParams(window.location.search);
  const topic = params.get("topic") || "cell";
  const concept = concepts[topic];

  // Update Nav
  document.getElementById("concept-nav").innerHTML = `
    <li><a href="#" class="active">${concept.title}</a></li>
    <li><a href="#">3D Model</a></li>
    <li><a href="#">AI Tutor</a></li>
    <li><a href="quiz.html?topic=${topic}">Quiz</a></li>
  `;

  // Update AI Tutor text
  document.getElementById("chat-title").innerText = `AI Tutor - ${concept.title}`;
  document.getElementById("chat-intro").innerText = `Hi! I'm your tutor. What would you like to know about ${concept.title}?`;

  // Load 3D model if exists
  if (concept.model) {
    load3DModel("model-placeholder", concept.model);
  } else {
    document.getElementById("model-placeholder").innerHTML = `
      <div style="text-align:center;">
        <i class="${concept.icon}" style="font-size:3rem; margin-bottom:10px;"></i>
        <p>${concept.title}</p>
        <p>${concept.description}</p>
      </div>`;
  }
});

/* =============================
   3D Model Loader (Three.js)
============================= */
function load3DModel(containerId, modelPath) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5f5f5);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const width = container.offsetWidth;
  const height = container.offsetHeight || 400;
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  camera.position.set(0, 1.5, 5);

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
  hemiLight.position.set(0, 20, 0);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1);
  dirLight.position.set(5, 10, 7.5);
  scene.add(dirLight);

  // Load model
  const loader = new THREE.GLTFLoader();
  loader.load(
    modelPath,
    (gltf) => {
      const model = gltf.scene;
      model.scale.set(2, 2, 2);
      model.position.y = -1;
      scene.add(model);

      // OrbitControls (for rotation/zoom)
      const controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;

      function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      }
      animate();
    },
    undefined,
    (error) => {
      console.error("Error loading model:", error);
      container.innerHTML = `<p style="color:red;">⚠️ Failed to load 3D model</p>`;
    }
  );

  // Handle resizing
  window.addEventListener("resize", () => {
    const newWidth = container.offsetWidth;
    const newHeight = container.offsetHeight || 400;
    camera.aspect = newWidth / newHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(newWidth, newHeight);
  });
}

/* =============================
   Quiz Page Placeholder Logic
============================= */
document.addEventListener("DOMContentLoaded", () => {
  const themeInputs = document.querySelectorAll("#theme-toggle, #dark-mode");
  const savedTheme = localStorage.getItem("holo-theme") === "dark";
  document.body.classList.toggle("dark", savedTheme);
  themeInputs.forEach((input) => {
    input.checked = savedTheme;
    input.addEventListener("change", () => {
      document.body.classList.toggle("dark", input.checked);
      localStorage.setItem("holo-theme", input.checked ? "dark" : "light");
      themeInputs.forEach((otherInput) => { otherInput.checked = input.checked; });
    });
  });

  if (document.getElementById("quiz-page")) {
    console.log("Quiz page loaded. TODO: Load quiz questions dynamically.");
  }

  const searchInput = document.querySelector(".search-bar input");
  if (searchInput) {
    const conceptCards = [...document.querySelectorAll(".concept-card")];
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      conceptCards.forEach((card) => {
        card.hidden = query && !card.textContent.toLowerCase().includes(query);
      });
    });
  }

  document.querySelectorAll("form").forEach((form) => {
    if (form.id === "login-form" || form.id === "signup-form" || form.id === "dashboard-chat-form") return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.createElement("p");
      status.className = "form-status";
      status.textContent = "Saved successfully.";
      form.querySelector(".form-status")?.remove();
      form.appendChild(status);
    });
  });

  const assistantForm = document.getElementById("dashboard-chat-form");
  const assistantInput = document.getElementById("dashboard-chat-input");
  const assistantMessages = document.getElementById("dashboard-chat-messages");
  const assistantLanguage = document.getElementById("chat-language");
  if (assistantForm && assistantInput && assistantMessages) {
    const detectLegacyLanguage = (question) => {
      if (/[	00-	7F]/.test(question)) return "hi";
      if (/[00-7F]/.test(question)) return "te";
      return "en";
    };
      const detectLanguage = (question) => {
        if (/[\u0900-\u097F]/.test(question)) return "hi";
        if (/[\u0C00-\u0C7F]/.test(question)) return "te";
        return "en";
      };
    const answerFor = (question) => {
      const prompt = question.toLowerCase();
      const language = assistantLanguage.value === "auto" ? detectLanguage(question) : assistantLanguage.value;
      const topic = prompt.includes("heart") || /हृदय|दिल|గుండె/.test(question) ? "heart" : prompt.includes("dna") || prompt.includes("genetic") || /डीएनए|జన్యు/.test(question) ? "dna" : prompt.includes("cell") || /कोशिका|కణం/.test(question) ? "cell" : prompt.includes("plan") || prompt.includes("10 minute") || /योजना|ప్లాన్/.test(question) ? "plan" : prompt.includes("quiz") || /क्विज़|ప్రశ్నలు/.test(question) ? "quiz" : "general";
      const answers = {
        en: {
          heart: "The heart is a muscular pump with four chambers. The right side sends blood to the lungs, while the left side sends oxygen-rich blood around the body.", dna: "DNA stores biological instructions in a double-helix structure. Genes are sections of DNA that influence inherited traits.", cell: "A cell is the basic unit of life. The nucleus stores genetic material, while mitochondria release usable energy for the cell.", plan: "Try this: 3 minutes to preview the lesson, 5 minutes to watch actively, then 2 minutes to answer a quiz question from memory.", quiz: "Quick check: which vessels carry blood away from the heart? Choose arteries, veins, capillaries, or valves, then open the Human Heart quiz to check.", general: "I can explain a concept, make a short study plan, or quiz you. Try asking about the heart, DNA, cells, or biology."
        },
        hi: {
          heart: "हृदय एक मांसपेशीय पंप है जिसमें चार कक्ष होते हैं। दायां भाग रक्त को फेफड़ों तक भेजता है और बायां भाग ऑक्सीजन युक्त रक्त को पूरे शरीर में भेजता है।", dna: "डीएनए डबल हेलिक्स संरचना में जैविक निर्देश रखता है। जीन डीएनए के वे भाग हैं जो विरासत में मिलने वाले गुणों को प्रभावित करते हैं।", cell: "कोशिका जीवन की मूल इकाई है। केंद्रक आनुवंशिक सामग्री रखता है और माइटोकॉन्ड्रिया ऊर्जा बनाते हैं।", plan: "यह योजना आजमाएं: 3 मिनट पाठ देखें, 5 मिनट ध्यान से सीखें और 2 मिनट बिना देखे एक प्रश्न हल करें।", quiz: "त्वरित प्रश्न: कौन सी रक्त वाहिकाएं रक्त को हृदय से दूर ले जाती हैं? विकल्प हैं धमनियां, शिराएं, केशिकाएं या वाल्व।", general: "मैं किसी विषय को समझा सकता हूं, पढ़ाई की योजना बना सकता हूं या क्विज़ ले सकता हूं।"
        },
        te: {
          heart: "గుండె నాలుగు గదులు ఉన్న కండరాల పంపు. కుడి భాగం రక్తాన్ని ఊపిరితిత్తులకు పంపుతుంది, ఎడమ భాగం ఆక్సిజన్ ఉన్న రక్తాన్ని శరీరమంతా పంపుతుంది.", dna: "DNA డబుల్ హెలిక్స్ నిర్మాణంలో జీవ సంబంధ సూచనలను నిల్వ చేస్తుంది. జన్యువులు వారసత్వ లక్షణాలను ప్రభావితం చేసే DNA భాగాలు.", cell: "కణం జీవితం యొక్క ప్రాథమిక యూనిట్. కేంద్రకం జన్యు పదార్థాన్ని నిల్వ చేస్తుంది, మైటోకాండ్రియా శక్తిని విడుదల చేస్తాయి.", plan: "ఈ ప్రణాళికను ప్రయత్నించండి: 3 నిమిషాలు పాఠాన్ని చూడండి, 5 నిమిషాలు శ్రద్ధగా నేర్చుకోండి, 2 నిమిషాలు జ్ఞాపకం నుండి ప్రశ్నకు సమాధానం ఇవ్వండి.", quiz: "చిన్న ప్రశ్న: రక్తాన్ని గుండె నుండి దూరంగా తీసుకెళ్లే నాళాలు ఏవి? ధమనులు, సిరలు, కేశనాళికలు లేదా కవాటాలు?", general: "నేను ఒక అంశాన్ని వివరించగలను, చదువు ప్రణాళిక తయారు చేయగలను లేదా క్విజ్ నిర్వహించగలను."
        }
      };
      return answers[language][topic];
    };
    const sendAssistantMessage = (question) => {
      if (!question.trim()) return;
      assistantMessages.insertAdjacentHTML("beforeend", `<div class="assistant-message user"></div>`);
      assistantMessages.lastElementChild.textContent = question;
      assistantInput.value = "";
      window.setTimeout(() => {
        assistantMessages.insertAdjacentHTML("beforeend", `<div class="assistant-message bot"></div>`);
        assistantMessages.lastElementChild.textContent = answerFor(question);
        assistantMessages.scrollTop = assistantMessages.scrollHeight;
      }, 250);
    };
    assistantForm.addEventListener("submit", (event) => { event.preventDefault(); sendAssistantMessage(assistantInput.value); });
    document.querySelectorAll(".assistant-prompts button").forEach((button) => {
      button.addEventListener("click", () => sendAssistantMessage(button.dataset.prompt));
    });
  }
});