// ============================================
// HookForge - LinkedIn Hook Generator
// Made by HERMEiAS (hermeias.org)
// Open Source - With Gemini 2.5 Pro AI Integration
// ============================================

// ============================================
// PARTICLE SYSTEM
// ============================================

class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 1.5 + 0.5
            });
        }
        
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, i) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.fill();
            
            // Draw connections
            this.particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 120)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particle system
let particleSystem;

// ============================================
// HOOK TEMPLATES
// ============================================

const hookTemplates = {
    professional: [
        "I've spent {years} years in {niche}.\n\nHere's what nobody tells you about {topic}:",
        "After working with 100+ {niche} companies,\n\nI noticed ONE pattern that separates winners from losers in {topic}.",
        "The {niche} industry is lying to you about {topic}.\n\nHere's the truth they don't want you to know:",
        "I made $0 my first year in {niche}.\n\nThen I discovered this about {topic}.\n\nNow? Everything changed.",
        "Most {niche} professionals get {topic} completely wrong.\n\nI did too, until I learned this:",
        "Stop what you're doing.\n\nIf you work in {niche}, this will change how you think about {topic}.",
        "I interviewed 50 top performers in {niche}.\n\nThey all said the same thing about {topic}:",
        "The biggest mistake I see in {niche}?\n\nMisunderstanding {topic}.\n\nLet me explain:",
        "Your {niche} career depends on understanding {topic}.\n\nHere's the framework I wish I had 10 years ago:",
        "I was wrong about {topic} for years.\n\nHere's what {niche} veterans finally taught me:",
        "Want to 10x your {niche} results?\n\nMaster {topic} first.\n\nHere's how:",
        "The {niche} playbook is changing.\n\n{topic} is no longer optional.\n\nHere's why:",
    ],
    
    creative: [
        "🚨 Plot twist:\n\n{topic} in {niche} isn't what you think.\n\nLet me ruin your day (in a good way):",
        "Imagine this:\n\nYou're crushing it in {niche}.\n\nThen {topic} hits you like a truck.\n\nHere's what happens next:",
        "I deleted my entire {niche} strategy yesterday.\n\nBecause of ONE insight about {topic}.\n\nHere's what I found:",
        "Picture the best {niche} professional you know.\n\nNow picture them failing at {topic}.\n\nThat was me. Until...",
        "What if everything you knew about {topic} was backwards?\n\nIn {niche}, it usually is.\n\nHear me out:",
        "The {niche} gods have spoken.\n\nAnd they have thoughts about {topic}.\n\n(You might want to sit down for this)",
        "I asked ChatGPT about {topic} in {niche}.\n\nIt was wrong.\n\nHere's what actually works:",
        "Confession time:\n\nI used to gatekeep this {topic} knowledge in {niche}.\n\nNot anymore. Here's everything:",
        "The {niche} industry has a dirty little secret about {topic}.\n\nI'm about to expose it:",
        "Forget everything you learned about {topic}.\n\n{niche} has evolved.\n\nThis is the new playbook:",
        "Hot take incoming 🔥\n\n{topic} in {niche} is overrated.\n\nBut here's what actually matters:",
        "I spent 3 months obsessing over {topic}.\n\nHere's what {niche} experts won't tell you:",
    ],
    
    technical: [
        "Data from 10,000+ {niche} companies reveals:\n\n{topic} follows a predictable pattern.\n\nHere are the numbers:",
        "I analyzed 500 {niche} case studies on {topic}.\n\n87% made the same mistake.\n\nHere's the fix:",
        "The ROI of {topic} in {niche}:\n\n→ 3.2x average improvement\n→ 47% cost reduction\n→ 6 month payback\n\nHere's how:",
        "A/B tested {topic} across 50 {niche} scenarios.\n\nResults shocked me.\n\nWinner: not what you'd expect.",
        "The {niche} algorithm for {topic}:\n\nStep 1: Most people stop here\nStep 2: This is where it gets interesting\nStep 3: The actual secret",
        "Breaking down {topic} in {niche}:\n\n• What works: counterintuitive\n• What fails: conventional wisdom\n• What's next: game-changing",
        "Measured every metric on {topic} for 12 months.\n\n{niche} benchmarks are wrong.\n\nHere's the real data:",
        "The {niche} equation for {topic}:\n\nInput × Consistency ÷ Complexity = Results\n\nLet me break this down:",
        "Reverse-engineered {topic} from top 1% {niche} performers.\n\n5 patterns emerged.\n\nPattern #3 is the game-changer:",
        "Cost of ignoring {topic} in {niche}:\n\n→ Year 1: Minor setback\n→ Year 2: Falling behind\n→ Year 3: Irrelevant\n\nHere's the prevention plan:",
        "Built a {topic} framework for {niche}.\n\nTested on 100 companies.\n\n94% saw results in 30 days.\n\nHere it is:",
        "The science behind {topic} in {niche}:\n\nResearch says one thing.\nPractice shows another.\n\nHere's what actually works:",
    ],
    
    leadership: [
        "I've led teams through {topic} for a decade.\n\nThe lesson that changed everything in {niche}:\n\nPeople don't resist change. They resist being changed.",
        "The best leaders in {niche} understand {topic} differently.\n\nIt's not about control.\n\nIt's about this:",
        "Asked my mentor about {topic}.\n\nTheir answer transformed my {niche} career:\n\n\"The question isn't how. It's who.\"",
        "Managing {topic} in {niche} taught me:\n\nThe team that argues together, wins together.\n\nHere's why conflict is your friend:",
        "Every {niche} leader will face {topic}.\n\nMost will fail.\n\nThe ones who succeed do this differently:",
        "My biggest {niche} failure was mishandling {topic}.\n\nCost: 2 years and my best people.\n\nLesson: priceless.",
        "The {niche} leaders crushing {topic} right now?\n\nThey're not the smartest.\n\nThey're the most adaptable.\n\nHere's their playbook:",
        "Stop managing {topic}.\n\nStart leading through it.\n\nThe difference in {niche}? Everything.",
        "What separates good from great in {niche}?\n\nHow you handle {topic} when no one's watching.\n\nHere's the test:",
        "The future of {niche} leadership is {topic}-centric.\n\nNot because it's trendy.\n\nBecause it works.\n\nHere's proof:",
        "I promote people who understand {topic}.\n\nNot because of skill.\n\nBecause of what it reveals about character.",
        "The {niche} industry needs more leaders who get {topic}.\n\nNot managers.\n\nLeaders.\n\nHere's the difference:",
    ],
    
    brainrot: [
        "POV: You finally understood {topic} in {niche}\n\n*sigma grindset intensifies*\n\nNo cap, here's the lore:",
        "Me: explains {topic} to my {niche} team\n\nThem: 👁️👄👁️\n\nMe: *proceeds to absolutely cook*\n\nHere's the tea:",
        "{topic} in {niche} is giving ✨main character energy✨\n\nAnd honestly? We need to talk about it.\n\nThis is lowkey important:",
        "The {niche} industry rn about {topic}:\n\n\"It's giving... confusion\"\n\nLet me explain like you're 5 (but make it professional):",
        "When {topic} hits different in {niche}:\n\n→ Boomers: 😤\n→ Millennials: 🤔\n→ Gen Z: understood the assignment\n\nHere's why:",
        "Not me discovering {topic} at 3am and questioning my entire {niche} career 💀\n\nAnyway, here's the breakdown:",
        "{topic} in {niche} said \"bet\" and chose violence\n\nAnd we're all just living in its world now:\n\n*chef's kiss* insights incoming:",
        "Tell me you understand {topic} without telling me you understand {topic}\n\n{niche} edition:\n\n(I'll go first)",
        "The {topic} girlies in {niche} are EATING rn\n\nAnd the rest of y'all are still sleeping on this:\n\nWake up bestie:",
        "Absolutely unhinged {topic} take for my {niche} people:\n\nWhat if we've been doing it wrong this whole time?\n\n*galaxy brain moment*",
        "CEO of not understanding {topic} → me, 6 months ago\n\nCEO of actually getting it → me now\n\nThe {niche} glow up is real:",
        "This {topic} hack is so illegal it should be banned from {niche}\n\n(not actually illegal, just criminally underrated)\n\nFree game:",
    ]
};

const powerWords = {
    numbers: ['7', '10', '15', '12', '5', '8', '3', '21', '30', '90'],
    years: ['5', '7', '10', '12', '15', '8', '20'],
    percentages: ['47%', '73%', '89%', '62%', '91%', '83%', '67%'],
};

// ============================================
// STATE MANAGEMENT
// ============================================

let userStats = {
    generated: 0,
    copied: 0,
    exported: 0,
    aiGenerated: 0
};

let settings = {
    aiHooksEnabled: true,  // Always enabled - AI only
    aiPostsEnabled: true,  // Always enabled - AI only
    postLength: 'medium',
    postTone: 'conversational'
};

let currentHooks = {};
let currentPosts = {};

// ============================================
// INITIALIZATION
// ============================================

function init() {
    // Clear all localStorage data for open source (including API keys)
    localStorage.clear();
    
    // Clear API key input field
    if (document.getElementById('api-key')) {
        document.getElementById('api-key').value = '';
    }
    
    // Reset stats
    userStats = {
        generated: 0,
        copied: 0,
        exported: 0,
        aiGenerated: 0
    };
    
    // Reset settings - AI always enabled
    settings = {
        aiHooksEnabled: true,  // Always enabled - AI only
        aiPostsEnabled: true,  // Always enabled - AI only
        postLength: 'medium',
        postTone: 'conversational'
    };
    
    // Initialize particle system
    particleSystem = new ParticleSystem();
    
    // Load fresh settings (will enforce AI enabled)
    loadSettings();
    loadApiKey();
    updateStatsDisplay();
    updateAIStatusUI();
    document.getElementById('niche').focus();
    
    // Close export menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.export-dropdown')) {
            document.getElementById('export-menu').classList.remove('show');
        }
    });
    
    // Close modal when clicking overlay
    document.getElementById('settings-modal').addEventListener('click', (e) => {
        if (e.target.id === 'settings-modal') {
            closeSettings();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSettings();
        }
    });
}

// ============================================
// SETTINGS MODAL
// ============================================

function openSettings() {
    document.getElementById('settings-modal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeSettings() {
    document.getElementById('settings-modal').classList.remove('show');
    document.body.style.overflow = '';
}

function loadSettings() {
    const saved = localStorage.getItem('hookforge_settings');
    if (saved) {
        const savedSettings = JSON.parse(saved);
        // Always enforce AI enabled, only load post settings
        settings.postLength = savedSettings.postLength || 'medium';
        settings.postTone = savedSettings.postTone || 'conversational';
        settings.aiHooksEnabled = true;  // Always enabled
        settings.aiPostsEnabled = true;  // Always enabled
    }
    
    // Update UI (checkboxes will be disabled)
    document.getElementById('ai-hooks-enabled').checked = true;
    document.getElementById('ai-posts-enabled').checked = true;
    document.getElementById('post-length').value = settings.postLength;
    document.getElementById('post-tone').value = settings.postTone;
}

function saveSettings() {
    // Always enforce AI enabled
    settings.aiHooksEnabled = true;
    settings.aiPostsEnabled = true;
    settings.postLength = document.getElementById('post-length').value;
    settings.postTone = document.getElementById('post-tone').value;
    
    localStorage.setItem('hookforge_settings', JSON.stringify(settings));
    updateAIStatusUI();
}

function updateAIStatusUI() {
    const apiKey = getApiKey();
    const aiIndicator = document.getElementById('ai-indicator');
    const aiStatusBar = document.getElementById('ai-status-bar');
    const generateBtn = document.getElementById('generate-btn');
    const featuresText = document.getElementById('ai-features-text');
    
    // AI is always enabled, but we need API key
    if (apiKey) {
        aiIndicator.style.display = 'block';
        aiStatusBar.style.display = 'flex';
        featuresText.textContent = 'AI Hooks + Full Posts';
        generateBtn.classList.add('ai-mode');
        generateBtn.querySelector('.btn-text').textContent = 'Generate with AI';
    } else {
        aiIndicator.style.display = 'none';
        aiStatusBar.style.display = 'flex';
        featuresText.textContent = 'Add API Key in Settings';
        generateBtn.classList.add('ai-mode');
        generateBtn.querySelector('.btn-text').textContent = 'Generate with AI';
    }
}

// ============================================
// USER STATISTICS
// ============================================

function loadStats() {
    const saved = localStorage.getItem('hookforge_stats');
    if (saved) {
        userStats = JSON.parse(saved);
    }
}

function saveStats() {
    localStorage.setItem('hookforge_stats', JSON.stringify(userStats));
    updateStatsDisplay();
}

function updateStatsDisplay() {
    document.getElementById('stat-generated').textContent = userStats.generated;
    document.getElementById('stat-copied').textContent = userStats.copied;
    document.getElementById('stat-exported').textContent = userStats.exported;
    document.getElementById('stat-ai').textContent = userStats.aiGenerated;
}

function incrementStat(stat) {
    userStats[stat]++;
    saveStats();
}

// ============================================
// API KEY MANAGEMENT
// ============================================

function toggleApiKeyVisibility() {
    const input = document.getElementById('api-key');
    const icon = document.getElementById('eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
}

function loadApiKey() {
    // Don't load saved keys - user must enter fresh on each session
    document.getElementById('api-key').value = '';
}

function saveApiKey() {
    const apiKey = document.getElementById('api-key').value.trim();
    
    if (!apiKey) {
        showApiStatus('Please enter an API key', 'error');
        return;
    }
    
    localStorage.setItem('hookforge_api_key', apiKey);
    showApiStatus('API key saved successfully! ✓', 'success');
    updateAIStatusUI();
}

async function testApiKey() {
    const apiKey = document.getElementById('api-key').value.trim();
    
    if (!apiKey) {
        showApiStatus('Please enter an API key first', 'error');
        return;
    }
    
    showApiStatus('Testing connection...', 'loading');
    
    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: 'Say "Connection successful!" in exactly those words.'
                    }]
                }]
            })
        });
        
        if (response.ok) {
            showApiStatus('✓ Connection successful! Gemini API is ready.', 'success');
            localStorage.setItem('hookforge_api_key', apiKey);
            updateAIStatusUI();
        } else {
            const error = await response.json();
            showApiStatus(`✗ Error: ${error.error?.message || 'Invalid API key'}`, 'error');
        }
    } catch (err) {
        showApiStatus(`✗ Connection failed: ${err.message}`, 'error');
    }
}

function showApiStatus(message, type) {
    const status = document.getElementById('api-status');
    status.textContent = message;
    status.className = 'api-status ' + type;
}

function getApiKey() {
    return document.getElementById('api-key').value.trim() || localStorage.getItem('hookforge_api_key');
}

// ============================================
// HOOK GENERATION
// ============================================

async function generateHooks() {
    const niche = document.getElementById('niche').value.trim();
    const topic = document.getElementById('topic').value.trim();
    
    // Validate inputs
    if (!niche || !topic) {
        shakeButton();
        showToast('Please fill in both niche and topic!');
        return;
    }
    
    if (niche.length < 2 || topic.length < 10) {
        shakeButton();
        showToast('Niche must be at least 2 characters and topic at least 10 characters!');
        return;
    }
    
    const apiKey = getApiKey();
    if (!apiKey) {
        shakeButton();
        showToast('Please add your Gemini API key in Settings!');
        openSettings();
        return;
    }
    
    const btn = document.getElementById('generate-btn');
    btn.classList.add('loading');
    btn.disabled = true;
    
    // Reset post displays and clear current data
    const types = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
    types.forEach(type => {
        const hookEl = document.getElementById(`hook-${type}`);
        const postEl = document.getElementById(`post-${type}`);
        const copyBtn = document.getElementById(`copy-post-${type}`);
        
        hookEl.textContent = '';
        postEl.textContent = '';
        postEl.style.display = 'none';
        copyBtn.style.display = 'none';
    });
    
    // Clear current data
    currentHooks = {};
    currentPosts = {};
    
    try {
        await generateWithAI(niche, topic, apiKey);
    } catch (error) {
        console.error('Generation error:', error);
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Generation failed. Please try again.');
    }
}

async function generateWithAI(niche, topic, apiKey) {
    const btn = document.getElementById('generate-btn');
    
    try {
        // Always generate both hooks and posts
        const prompt = buildFullPrompt(niche, topic);
        
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.9,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 4096,
                }
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid API response format');
        }
        
        const text = data.candidates[0].content.parts[0].text;
        
        if (!text || text.trim().length === 0) {
            throw new Error('Empty response from API');
        }
        
        // Try to extract JSON from response
        let result;
        try {
            // Look for JSON object in the response
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                result = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found in response');
            }
        } catch (parseError) {
            console.error('Parse error:', parseError, 'Response text:', text);
            throw new Error('Failed to parse AI response. Please try again.');
        }
        
        // Validate result structure
        if (!result.hooks || typeof result.hooks !== 'object') {
            throw new Error('Invalid hooks in response');
        }
        
        // Ensure all 5 hook types are present
        const requiredTypes = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
        const missingTypes = requiredTypes.filter(type => !result.hooks[type] || !result.hooks[type].trim());
        
        if (missingTypes.length > 0) {
            throw new Error(`Missing hooks for: ${missingTypes.join(', ')}`);
        }
        
        // Set hooks
        currentHooks = result.hooks;
        displayHooks(result.hooks);
        
        // Handle posts - if not present, generate them separately
        if (result.posts && typeof result.posts === 'object') {
            // Validate posts
            const missingPosts = requiredTypes.filter(type => !result.posts[type] || !result.posts[type].trim());
            if (missingPosts.length === 0) {
                currentPosts = result.posts;
                displayPosts(result.posts);
            } else {
                // Some posts missing, generate all posts separately
                console.log('Some posts missing, generating separately...');
                await generatePostsWithAI(niche, topic, result.hooks, true);
            }
        } else {
            // No posts in response, generate them separately
            console.log('Posts not in response, generating separately...');
            await generatePostsWithAI(niche, topic, result.hooks, true);
        }
        
        // Update stats
        userStats.generated += 5;
        userStats.aiGenerated += 5;
        if (currentPosts && Object.keys(currentPosts).length > 0) {
            userStats.aiGenerated += 5;
        }
        saveStats();
        
        // Show results
        btn.classList.remove('loading');
        btn.disabled = false;
        document.getElementById('results').style.display = 'block';
        
        document.getElementById('results').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
        
    } catch (error) {
        console.error('AI generation error:', error);
        btn.classList.remove('loading');
        btn.disabled = false;
        
        let errorMessage = 'Generation failed. ';
        if (error.message.includes('API key')) {
            errorMessage += 'Please check your API key in Settings.';
        } else if (error.message.includes('quota') || error.message.includes('rate limit')) {
            errorMessage += 'API quota exceeded. Please try again later.';
        } else {
            errorMessage += error.message || 'Please try again.';
        }
        
        showToast(errorMessage);
        throw error;
    }
}

async function generatePostsWithAI(niche, topic, hooks, isFallback = false) {
    const apiKey = getApiKey();
    
    if (!apiKey) {
        console.error('No API key available for post generation');
        return;
    }
    
    // Validate hooks
    const requiredTypes = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
    const missingHooks = requiredTypes.filter(type => !hooks[type] || !hooks[type].trim());
    if (missingHooks.length > 0) {
        console.error('Missing hooks:', missingHooks);
        return;
    }
    
    const lengthGuide = {
        short: '100-150 words',
        medium: '200-300 words',
        long: '400-500 words'
    };
    
    const prompt = `You are a viral LinkedIn content expert. Generate 5 complete LinkedIn posts based on these hooks.

Niche: ${niche}
Topic: ${topic}
Post Length: ${lengthGuide[settings.postLength]}
Writing Tone: ${settings.postTone}

Hooks to expand into full posts:
1. PROFESSIONAL: ${hooks.professional}
2. CREATIVE: ${hooks.creative}
3. TECHNICAL: ${hooks.technical}
4. LEADERSHIP: ${hooks.leadership}
5. BRAIN ROT: ${hooks.brainrot}

Requirements for EACH post:
- Start with the provided hook
- Expand into a complete, engaging LinkedIn post
- Match the ${settings.postTone} tone
- Target ${lengthGuide[settings.postLength]} length
- Include line breaks for readability
- End with a call-to-action or question
- Make it shareable and engagement-worthy

Return ONLY a JSON object in this exact format (no markdown, no code blocks):
{
    "posts": {
        "professional": "full post text here",
        "creative": "full post text here",
        "technical": "full post text here",
        "leadership": "full post text here",
        "brainrot": "full post text here"
    }
}`;

    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-goog-api-key': apiKey
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.9,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 4096,
                }
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid API response format');
        }
        
        const text = data.candidates[0].content.parts[0].text;
        
        if (!text || text.trim().length === 0) {
            throw new Error('Empty response from API');
        }
        
        let result;
        try {
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                result = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('No JSON found');
            }
        } catch (parseError) {
            console.error('Parse error:', parseError, 'Response text:', text);
            if (!isFallback) {
                const btn = document.getElementById('generate-btn');
                btn.classList.remove('loading');
                btn.disabled = false;
                showToast('Failed to generate posts. Hooks are ready to use.');
            }
            return;
        }
        
        // Validate posts
        if (!result.posts || typeof result.posts !== 'object') {
            console.error('Invalid posts in response');
            if (!isFallback) {
                const btn = document.getElementById('generate-btn');
                btn.classList.remove('loading');
                btn.disabled = false;
                showToast('Failed to generate posts. Hooks are ready to use.');
            }
            return;
        }
        
        // Validate all 5 posts are present
        const requiredTypes = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
        const missingPosts = requiredTypes.filter(type => !result.posts[type] || !result.posts[type].trim());
        
        if (missingPosts.length > 0) {
            console.error('Missing posts:', missingPosts);
            if (!isFallback) {
                const btn = document.getElementById('generate-btn');
                btn.classList.remove('loading');
                btn.disabled = false;
                showToast('Some posts failed to generate. Hooks are ready to use.');
            }
            return;
        }
        
        // Set and display posts
        currentPosts = result.posts;
        displayPosts(result.posts);
        userStats.aiGenerated += 5;
        saveStats();
        
        // Only update UI if not called as fallback (fallback means UI is already handled)
        if (!isFallback) {
            const btn = document.getElementById('generate-btn');
            btn.classList.remove('loading');
            btn.disabled = false;
            document.getElementById('results').style.display = 'block';
            userStats.generated += 5;
            saveStats();
            
            document.getElementById('results').scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
        
    } catch (error) {
        console.error('Post generation error:', error);
        if (!isFallback) {
            const btn = document.getElementById('generate-btn');
            btn.classList.remove('loading');
            btn.disabled = false;
            showToast('Failed to generate posts. Hooks are ready to use.');
        }
    }
}

function buildHooksOnlyPrompt(niche, topic) {
    return `You are a viral LinkedIn content expert. Generate 5 different LinkedIn post hooks for the following:

Niche: ${niche}
Topic: ${topic}

Generate exactly 5 hooks in these styles:
1. PROFESSIONAL - Authority-building, establishes credibility, uses experience/data
2. CREATIVE - Pattern-interrupting, unexpected angles, storytelling hooks
3. TECHNICAL - Data-driven, uses numbers/stats, analytical approach
4. LEADERSHIP - Thought leadership, management insights, team/culture focused
5. BRAIN ROT - Gen-Z style, uses internet slang, memes, emojis, chaotic energy

Requirements for EACH hook:
- Must be 2-4 lines maximum (LinkedIn shows only first 2-3 lines before "see more")
- Use line breaks strategically for readability
- Create curiosity gap that makes people want to click "see more"
- Be specific to the niche and topic provided
- End with a colon or ellipsis to imply more content follows

Return ONLY a JSON object in this exact format (no markdown, no code blocks):
{
    "hooks": {
        "professional": "hook text here",
        "creative": "hook text here",
        "technical": "hook text here",
        "leadership": "hook text here",
        "brainrot": "hook text here"
    }
}`;
}

function buildFullPrompt(niche, topic) {
    const lengthGuide = {
        short: '100-150 words',
        medium: '200-300 words',
        long: '400-500 words'
    };
    
    return `You are a viral LinkedIn content expert. Generate 5 complete LinkedIn posts with hooks for the following:

Niche: ${niche}
Topic: ${topic}
Post Length: ${lengthGuide[settings.postLength]}
Writing Tone: ${settings.postTone}

Generate exactly 5 hooks AND full posts in these styles:
1. PROFESSIONAL - Authority-building, establishes credibility
2. CREATIVE - Pattern-interrupting, unexpected angles
3. TECHNICAL - Data-driven, analytical approach
4. LEADERSHIP - Thought leadership, management insights
5. BRAIN ROT - Gen-Z style, internet slang, chaotic energy

Requirements for HOOKS:
- Must be 2-4 lines maximum
- Create curiosity gap
- End with colon or ellipsis

Requirements for POSTS:
- Start with the hook
- Match the ${settings.postTone} tone
- Target ${lengthGuide[settings.postLength]} length
- Include line breaks for readability
- End with call-to-action or question

Return ONLY a JSON object in this exact format (no markdown, no code blocks):
{
    "hooks": {
        "professional": "hook text",
        "creative": "hook text",
        "technical": "hook text",
        "leadership": "hook text",
        "brainrot": "hook text"
    },
    "posts": {
        "professional": "full post text",
        "creative": "full post text",
        "technical": "full post text",
        "leadership": "full post text",
        "brainrot": "full post text"
    }
}`;
}

function generateHook(type, niche, topic) {
    const templates = hookTemplates[type];
    const template = templates[Math.floor(Math.random() * templates.length)];
    
    let hook = template
        .replace(/{niche}/g, niche)
        .replace(/{topic}/g, topic)
        .replace(/{years}/g, powerWords.years[Math.floor(Math.random() * powerWords.years.length)]);
    
    return hook;
}

function displayHooks(hooks) {
    const types = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
    
    types.forEach((type, index) => {
        const element = document.getElementById(`hook-${type}`);
        element.classList.add('loading');
        element.textContent = '';
        
        setTimeout(() => {
            element.classList.remove('loading');
            typeWriter(element, hooks[type], 15);
        }, index * 150);
    });
}

function displayPosts(posts) {
    const types = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
    
    types.forEach((type, index) => {
        const postElement = document.getElementById(`post-${type}`);
        const copyBtn = document.getElementById(`copy-post-${type}`);
        
        if (posts[type]) {
            postElement.style.display = 'block';
            copyBtn.style.display = 'flex';
            postElement.classList.add('loading');
            postElement.textContent = '';
            
            setTimeout(() => {
                postElement.classList.remove('loading');
                postElement.textContent = posts[type];
            }, 1000 + index * 200);
        }
    });
}

function typeWriter(element, text, speed) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// COPY FUNCTIONALITY
// ============================================

function copyHook(type) {
    const hookContent = document.getElementById(`hook-${type}`).textContent;
    
    navigator.clipboard.writeText(hookContent).then(() => {
        showToast('Hook copied!');
        incrementStat('copied');
    }).catch(err => {
        fallbackCopy(hookContent);
        showToast('Hook copied!');
        incrementStat('copied');
    });
}

function copyPost(type) {
    const postContent = document.getElementById(`post-${type}`).textContent;
    
    navigator.clipboard.writeText(postContent).then(() => {
        showToast('Full post copied!');
        incrementStat('copied');
    }).catch(err => {
        fallbackCopy(postContent);
        showToast('Full post copied!');
        incrementStat('copied');
    });
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

function copyAllHooks() {
    const allHooks = Object.entries(currentHooks)
        .map(([type, hook]) => `[${type.toUpperCase()}]\n${hook}`)
        .join('\n\n---\n\n');
    
    navigator.clipboard.writeText(allHooks).then(() => {
        showToast('All hooks copied!');
        incrementStat('copied');
        toggleExportMenu();
    });
}

// ============================================
// EXPORT FUNCTIONALITY
// ============================================

function toggleExportMenu() {
    const menu = document.getElementById('export-menu');
    menu.classList.toggle('show');
}

function exportAs(format) {
    const niche = document.getElementById('niche').value.trim();
    const topic = document.getElementById('topic').value.trim();
    const timestamp = new Date().toISOString().split('T')[0];
    
    let content = '';
    let filename = `hookforge-hooks-${timestamp}`;
    let mimeType = 'text/plain';
    
    switch (format) {
        case 'txt':
            content = generateTxtExport(niche, topic);
            filename += '.txt';
            break;
            
        case 'json':
            content = generateJsonExport(niche, topic);
            filename += '.json';
            mimeType = 'application/json';
            break;
            
        case 'csv':
            content = generateCsvExport(niche, topic);
            filename += '.csv';
            mimeType = 'text/csv';
            break;
            
        case 'md':
            content = generateMarkdownExport(niche, topic);
            filename += '.md';
            break;
    }
    
    downloadFile(content, filename, mimeType);
    incrementStat('exported');
    toggleExportMenu();
    showToast(`Exported as ${format.toUpperCase()}!`);
}

function generateTxtExport(niche, topic) {
    let output = `HERMEiAS // HookForge
LinkedIn Hook Generator
Generated: ${new Date().toLocaleString()}
Niche: ${niche}
Topic: ${topic}

========================================

`;

    const types = ['professional', 'creative', 'technical', 'leadership', 'brainrot'];
    const labels = {
        professional: 'PROFESSIONAL - Authority Builder',
        creative: 'CREATIVE - Pattern Interrupt',
        technical: 'TECHNICAL - Data-Driven',
        leadership: 'LEADERSHIP - Thought Leader',
        brainrot: 'BRAIN ROT - Chaos Mode'
    };
    
    types.forEach(type => {
        output += `[${labels[type]}]\n`;
        output += `HOOK:\n${currentHooks[type]}\n`;
        if (currentPosts[type]) {
            output += `\nFULL POST:\n${currentPosts[type]}\n`;
        }
        output += `\n----------------------------------------\n\n`;
    });
    
    output += `Pro Tips for 100K+ Impressions:
→ Post between 7-9 AM or 5-7 PM
→ Reply to every comment within the first hour
→ Use line breaks after your hook
→ End with a question to drive engagement

HERMEiAS // HookForge
hermeias.org`;
    
    return output;
}

function generateJsonExport(niche, topic) {
    return JSON.stringify({
        metadata: {
            generator: 'HERMEiAS // HookForge',
            website: 'hermeias.org',
            generated: new Date().toISOString(),
            niche: niche,
            topic: topic,
            settings: settings
        },
        hooks: currentHooks,
        posts: currentPosts
    }, null, 2);
}

function generateCsvExport(niche, topic) {
    const rows = [
        ['HERMEiAS // HookForge', '', '', '', '', '', ''],
        ['hermeias.org', '', '', '', '', '', ''],
        ['Type', 'Tag', 'Hook', 'Full Post', 'Niche', 'Topic', 'Generated']
    ];
    
    const tags = {
        professional: 'Authority Builder',
        creative: 'Pattern Interrupt',
        technical: 'Data-Driven',
        leadership: 'Thought Leader',
        brainrot: 'Chaos Mode'
    };
    
    Object.entries(currentHooks).forEach(([type, hook]) => {
        rows.push([
            type.charAt(0).toUpperCase() + type.slice(1),
            tags[type],
            `"${hook.replace(/"/g, '""')}"`,
            currentPosts[type] ? `"${currentPosts[type].replace(/"/g, '""')}"` : '',
            niche,
            topic,
            new Date().toISOString()
        ]);
    });
    
    return rows.map(row => row.join(',')).join('\n');
}

function generateMarkdownExport(niche, topic) {
    let output = `# HERMEiAS // HookForge

**Generated:** ${new Date().toLocaleString()}  
**Niche:** ${niche}  
**Topic:** ${topic}

---

`;

    const types = [
        { key: 'professional', icon: '💼', label: 'Professional', tag: 'Authority Builder' },
        { key: 'creative', icon: '🎨', label: 'Creative', tag: 'Pattern Interrupt' },
        { key: 'technical', icon: '⚙️', label: 'Technical', tag: 'Data-Driven' },
        { key: 'leadership', icon: '👑', label: 'Leadership', tag: 'Thought Leader' },
        { key: 'brainrot', icon: '🧠', label: 'Brain Rot', tag: 'Chaos Mode' }
    ];
    
    types.forEach(t => {
        output += `## ${t.icon} ${t.label} (${t.tag})\n\n`;
        output += `### Hook\n\`\`\`\n${currentHooks[t.key]}\n\`\`\`\n\n`;
        if (currentPosts[t.key]) {
            output += `### Full Post\n${currentPosts[t.key]}\n\n`;
        }
        output += `---\n\n`;
    });
    
    output += `## 🚀 Pro Tips for 100K+ Impressions

- Post between 7-9 AM or 5-7 PM (local time of your audience)
- Reply to every comment within the first hour
- Use line breaks after your hook for better readability
- End with a question to drive engagement

---

**HERMEiAS // HookForge**  
[hermeias.org](https://hermeias.org)`;
    
    return output;
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ============================================
// UI HELPERS
// ============================================

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function shakeButton() {
    const btn = document.getElementById('generate-btn');
    btn.style.animation = 'shake 0.5s ease';
    
    setTimeout(() => {
        btn.style.animation = '';
    }, 500);
    
    if (!document.getElementById('shake-style')) {
        const style = document.createElement('style');
        style.id = 'shake-style';
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                20% { transform: translateX(-10px); }
                40% { transform: translateX(10px); }
                60% { transform: translateX(-10px); }
                80% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    const nicheInput = document.getElementById('niche');
    const topicInput = document.getElementById('topic');
    
    if (!nicheInput.value.trim()) {
        nicheInput.style.borderColor = 'var(--text-primary)';
        setTimeout(() => {
            nicheInput.style.borderColor = '';
        }, 2000);
    }
    
    if (!topicInput.value.trim()) {
        topicInput.style.borderColor = 'var(--text-primary)';
        setTimeout(() => {
            topicInput.style.borderColor = '';
        }, 2000);
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

document.getElementById('generate-btn').addEventListener('click', generateHooks);

document.getElementById('niche').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('topic').focus();
    }
});

document.getElementById('topic').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generateHooks();
    }
});

document.querySelectorAll('.hook-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

window.addEventListener('load', init);

