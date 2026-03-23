// Mock Data
const coursesData = [
    {
        id: 1,
        title: "The Complete Web Development Bootcamp 2026",
        author: "Dr. Angela Yu",
        rating: 4.9,
        reviews: 24500,
        price: 19.99,
        oldPrice: 89.99,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
        badge: "Bestseller",
        level: "All Levels"
    },
    {
        id: 2,
        title: "Advanced UI/UX Design with Figma and Framer",
        author: "Gary Simon",
        rating: 4.8,
        reviews: 12400,
        price: 15.99,
        oldPrice: 59.99,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
        badge: "Highest Rated",
        level: "Intermediate"
    },
    {
        id: 3,
        title: "Machine Learning A-Z™: AI, Python & R",
        author: "Kirill Eremenko",
        rating: 4.7,
        reviews: 43200,
        price: 24.99,
        oldPrice: 109.99,
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
        badge: "Hot",
        level: "Beginner"
    },
    {
        id: 4,
        title: "iOS 18 & Swift 6 - The Complete iOS App Course",
        author: "Angela Yu",
        rating: 4.8,
        reviews: 18900,
        price: 14.99,
        oldPrice: 94.99,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
        badge: "New",
        level: "All Levels"
    },
    {
        id: 5,
        title: "React, Next.js, and TypeScript Masterclass",
        author: "Maximilian S.",
        rating: 4.9,
        reviews: 8000,
        price: 18.99,
        oldPrice: 84.99,
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80",
        badge: "Updated",
        level: "Advanced"
    },
    {
        id: 6,
        title: "100 Days of Code: The Complete Python Pro Bootcamp",
        author: "Angela Yu",
        rating: 4.8,
        reviews: 65100,
        price: 22.99,
        oldPrice: 99.99,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        badge: "Bestseller",
        level: "Beginner"
    }
];

const categoriesData = [
    { title: "Web Architecture", icon: "🌐", courses: "2,450" },
    { title: "Data Science", icon: "📊", courses: "1,890" },
    { title: "UI/UX Design", icon: "🎨", courses: "1,200" },
    { title: "Mobile & iOS", icon: "📱", courses: "950" },
    { title: "Cloud Ops", icon: "☁️", courses: "1,120" },
    { title: "Marketing", icon: "📈", courses: "3,400" },
    { title: "Business Strategy", icon: "💼", courses: "5,100" },
    { title: "Cybersecurity", icon: "🔒", courses: "840" }
];

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Render Categories
    const categoriesGrid = document.getElementById("categoriesGrid");
    if (categoriesGrid) {
        categoriesData.forEach(cat => {
            const el = document.createElement('a');
            el.href = 'courses.html';
            el.className = 'category-card interactive';
            el.innerHTML = `
                <div class="category-icon">${cat.icon}</div>
                <div class="category-info">
                    <h3>${cat.title}</h3>
                    <p>${cat.courses} Courses</p>
                </div>
            `;
            categoriesGrid.appendChild(el);
        });
    }

    // 3. Render Featured Courses
    const renderCourses = (containerId, limit = null) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const coursesToRender = limit ? coursesData.slice(0, limit) : coursesData;
        
        coursesToRender.forEach(course => {
            const el = document.createElement('div');
            el.className = 'course-card interactive animate-in';
            el.innerHTML = `
                <div class="img-wrapper" onclick="window.location.href='course-details.html'" style="cursor:pointer">
                    <span class="course-badge">${course.badge}</span>
                    <img src="${course.image}" alt="${course.title}" loading="lazy">
                </div>
                <div class="course-content">
                    <div class="course-meta">
                        <span>${course.level}</span>
                        <div class="course-rating">
                            ★ ${course.rating} <span style="color:var(--clr-text-muted);font-weight:400">(${course.reviews})</span>
                        </div>
                    </div>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-author">
                        <div class="author-avatar"></div>
                        <span class="author-name">${course.author}</span>
                    </div>
                    <div class="course-footer">
                        <div>
                            <span class="course-price">$${course.price}</span>
                            <span class="course-old-price">$${course.oldPrice}</span>
                        </div>
                        <a href="checkout.html" class="btn btn-primary" style="padding: 0.4rem 1rem">Enroll</a>
                    </div>
                </div>
            `;
            container.appendChild(el);
        });
    };

    renderCourses("featuredGrid", 6);
    renderCourses("allCoursesGrid"); // For the courses.html page
    
    // 4. Ask Gemini Widget Logic
    const geminiFab = document.getElementById("geminiFab");
    const geminiChatWindow = document.getElementById("geminiChatWindow");
    const geminiCloseBtn = document.getElementById("geminiCloseBtn");
    const geminiSendBtn = document.getElementById("geminiSendBtn");
    const geminiInput = document.getElementById("geminiInput");
    const geminiChatBody = document.getElementById("geminiChatBody");

    if (geminiFab && geminiChatWindow) {
        // Toggle chat window
        geminiFab.addEventListener("click", () => {
            geminiChatWindow.style.display = 'flex';
            setTimeout(() => geminiChatWindow.classList.add("open"), 10);
        });

        geminiCloseBtn.addEventListener("click", () => {
            geminiChatWindow.classList.remove("open");
            setTimeout(() => geminiChatWindow.style.display = 'none', 300);
        });

        // Function to add a message
        const addMessage = (message, sender) => {
            const msgDiv = document.createElement("div");
            msgDiv.className = `gemini-message ${sender}-message`;
            msgDiv.textContent = message;
            geminiChatBody.appendChild(msgDiv);
            geminiChatBody.scrollTop = geminiChatBody.scrollHeight;
        };

        // Handle sending messages
        const handleSendMessage = () => {
            const text = geminiInput.value.trim();
            if (text) {
                // Add user message
                addMessage(text, "user");
                geminiInput.value = "";

                // Mock AI response
                setTimeout(() => {
                    const responses = [
                        "That's a great question! Based on your courses, I'd recommend starting with Web Architecture.",
                        "I can certainly help you with that. Are you looking for a specific topic or a general overview?",
                        "Interesting! Many learners have asked similar questions. Let me pull up some resources for you.",
                        "I am Gemini, your learning assistant. I can help you find courses, summarize topics, and answer technical questions."
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    addMessage(randomResponse, "ai");
                }, 1000);
            }
        };

        geminiSendBtn.addEventListener("click", handleSendMessage);
        geminiInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") handleSendMessage();
        });
    }

});
