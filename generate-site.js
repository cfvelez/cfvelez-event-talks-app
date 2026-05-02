
const fs = require('fs');
const path = require('path');

const talksData = [
    {
        title: "Introduction to Large Language Models (LLMs)",
        speakers: ["Dr. Anya Sharma"],
        category: ["AI", "Machine Learning", "LLM"],
        duration: 60,
        description: "An overview of Large Language Models, their architecture, training processes, and common applications in natural language processing. We'll cover transformers, attention mechanisms, and the rise of generative AI."
    },
    {
        title: "Microservices Architecture: Best Practices",
        speakers: ["Mark Johnson", "Sarah Lee"],
        category: ["Software Engineering", "Architecture", "Microservices"],
        duration: 60,
        description: "Dive into the world of microservices. This talk will explore design principles, communication patterns, data management strategies, and operational best practices for building scalable and resilient microservice-based applications."
    },
    {
        title: "Modern JavaScript: ESNext Features & Beyond",
        speakers: ["Emily Chen"],
        category: ["Web Development", "JavaScript", "Frontend"],
        duration: 60,
        description: "Explore the latest features in ECMAScript (ESNext) and how they enhance modern JavaScript development. We'll cover new syntax, asynchronous patterns, and tips for writing cleaner, more efficient code."
    },
    {
        title: "Ethical AI: Bias, Fairness, and Transparency",
        speakers: ["Dr. Alex Ramirez"],
        category: ["AI", "Ethics", "Responsible AI"],
        duration: 60,
        description: "A critical discussion on the ethical implications of artificial intelligence. We'll examine issues of algorithmic bias, fairness in AI systems, and the importance of transparency and accountability in AI development."
    },
    {
        title: "Containerization with Docker & Kubernetes",
        speakers: ["David Kim"],
        category: ["DevOps", "Cloud Native", "Containers"],
        duration: 60,
        description: "Learn how to effectively use Docker for containerization and Kubernetes for orchestrating containerized applications. This session will cover basic concepts, deployment strategies, and managing applications at scale."
    },
    {
        title: "Full-Stack Development with Node.js & React",
        speakers: ["Jessica Wong"],
        category: ["Web Development", "Full-Stack", "JavaScript"],
        duration: 60,
        description: "Build a complete full-stack application using Node.js for the backend and React for the frontend. We'll cover API design, data flow, authentication, and deployment considerations."
    }
];

// Helper function to format time
const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
};

// Function to generate the static HTML for the schedule in Node.js
const generateStaticScheduleHTML = (talks, eventStartTime, lunchBreakAfterTalkIndex, lunchDurationMinutes, transitionDurationMinutes) => {
    let currentMoment = new Date(`2026-05-02T${eventStartTime}:00`); // Use a dummy date for time calculations
    let scheduleHTML = '';
    let talkCounter = 0;

    talks.forEach((talk, index) => {
        if (talkCounter === lunchBreakAfterTalkIndex) {
            // Add transition before lunch if it's not the very beginning
            if (talkCounter > 0) {
                currentMoment.setMinutes(currentMoment.getMinutes() + transitionDurationMinutes);
            }

            const lunchStart = formatTime(currentMoment);
            currentMoment.setMinutes(currentMoment.getMinutes() + lunchDurationMinutes);
            const lunchEnd = formatTime(currentMoment);

            scheduleHTML += `
                <div class="schedule-item lunch">
                    <div class="talk-time">${lunchStart} - ${lunchEnd}</div>
                    <div class="talk-details">
                        <h3>Lunch Break</h3>
                        <p>Enjoy your meal!</p>
                    </div>
                </div>
            `;
            currentMoment.setMinutes(currentMoment.getMinutes() + transitionDurationMinutes); // Transition after lunch
        }

        const start = formatTime(currentMoment);
        currentMoment.setMinutes(currentMoment.getMinutes() + talk.duration);
        const end = formatTime(currentMoment);

        scheduleHTML += `
            <div class="schedule-item talk" data-categories="${talk.category.map(c => c.toLowerCase()).join(' ')}">
                <div class="talk-time">${start} - ${end}</div>
                <div class="talk-details">
                    <h3>${talk.title}</h3>
                    <p class="speakers">Speaker(s): ${talk.speakers.join(', ')}</p>
                    <p class="categories">Categories: ${talk.category.join(', ')}</p>
                    <p class="description">${talk.description}</p>
                </div>
            </div>
        `;
        talkCounter++;

        if (index < talks.length - 1) { // Add transition after talk if not the last one
            currentMoment.setMinutes(currentMoment.getMinutes() + transitionDurationMinutes);
        }
    });

    return scheduleHTML;
};

const eventStartTime = "10:00"; // HH:MM
const lunchBreakAfterTalk = 3;
const lunchDuration = 60; // minutes
const transitionDuration = 10; // minutes

const staticScheduleHTML = generateStaticScheduleHTML(
    talksData,
    eventStartTime,
    lunchBreakAfterTalk,
    lunchDuration,
    transitionDuration
);

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Technical Talks Event Schedule</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f4f4f4;
            color: #333;
            line-height: 1.6;
        }
        .container {
            max-width: 960px;
            margin: 20px auto;
            background: #fff;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1, h2, h3 {
            color: #0056b3;
            text-align: center;
        }
        .search-container {
            margin-bottom: 30px;
            text-align: center;
        }
        .search-container input {
            width: 80%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 5px;
            font-size: 16px;
            max-width: 400px;
        }
        .schedule {
            display: grid;
            grid-template-columns: 1fr;
            gap: 20px;
        }
        .schedule-item {
            background: #e9ecef;
            padding: 20px;
            border-radius: 8px;
            display: flex;
            align-items: flex-start;
            box-shadow: 0 1px 5px rgba(0,0,0,0.05);
        }
        .schedule-item.talk {
            border-left: 5px solid #007bff;
        }
        .schedule-item.lunch {
            border-left: 5px solid #28a745;
            background-color: #d4edda;
        }
        .talk-time {
            font-weight: bold;
            color: #0056b3;
            flex: 0 0 120px; /* Fixed width for time */
            margin-right: 20px;
            font-size: 1.1em;
        }
        .talk-details {
            flex-grow: 1;
        }
        .talk-details h3 {
            margin-top: 0;
            margin-bottom: 10px;
            color: #0056b3;
            text-align: left;
        }
        .talk-details .speakers {
            font-style: italic;
            color: #555;
            margin-bottom: 5px;
        }
        .talk-details .categories {
            font-size: 0.9em;
            color: #777;
            margin-bottom: 15px;
        }
        .talk-details .description {
            font-size: 0.95em;
            color: #444;
        }

        /* Responsive adjustments */
        @media (max-width: 600px) {
            .schedule-item {
                flex-direction: column;
                align-items: center;
                text-align: center;
            }
            .talk-time {
                margin-right: 0;
                margin-bottom: 10px;
            }
            .talk-details h3 {
                text-align: center;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Technical Talks Event</h1>
        <h2>Event Schedule</h2>

        <div class="search-container">
            <input type="text" id="categorySearch" placeholder="Search by category (e.g., AI, Web Development)">
        </div>

        <div id="scheduleContainer" class="schedule">
            ${staticScheduleHTML}
        </div>
    </div>

    <script>
        const talks = ${JSON.stringify(talksData, null, 4)}; // Still need talks data for client-side filtering
        // Event parameters are also needed for re-rendering if dynamic rendering was chosen
        const lunchBreakAfterTalk = 3;
        const lunchDuration = 60; // minutes
        const transitionDuration = 10; // minutes

        function renderSchedule(filterKeyword = '') {
            const scheduleItems = document.querySelectorAll('#scheduleContainer .schedule-item');
            const lowerCaseFilter = filterKeyword.toLowerCase();
            let visibleTalksCount = 0;

            scheduleItems.forEach(item => {
                // Handle lunch break items (always visible unless explicitly filtered)
                if (item.classList.contains('lunch')) {
                    item.style.display = ''; // Always show lunch break
                    return;
                }

                // Handle talk items
                const categories = item.getAttribute('data-categories');
                if (categories && categories.includes(lowerCaseFilter)) {
                    item.style.display = ''; // Show matching talks
                    visibleTalksCount++;
                } else {
                    item.style.display = 'none'; // Hide non-matching talks
                }
            });

            const noResultsMessage = document.getElementById('noResultsMessage');
            if (visibleTalksCount === 0 && lowerCaseFilter !== '') {
                if (!noResultsMessage) {
                    const messageDiv = document.createElement('p');
                    messageDiv.id = 'noResultsMessage';
                    messageDiv.style.textAlign = 'center';
                    messageDiv.style.padding = '20px';
                    messageDiv.textContent = 'No talks found matching your search criteria.';
                    document.getElementById('scheduleContainer').appendChild(messageDiv);
                } else {
                    noResultsMessage.style.display = '';
                }
            } else {
                if (noResultsMessage) {
                    noResultsMessage.style.display = 'none';
                }
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            // Initial render is not needed as HTML is static
            const searchInput = document.getElementById('categorySearch');
            searchInput.addEventListener('keyup', (event) => {
                renderSchedule(event.target.value);
            });
        });
    </script>
</body>
</html>
