document.getElementById('procrastinationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // 1. Get Input Values and Calculate Score
    const q1 = parseInt(document.getElementById('q1').value);
    const q2 = parseInt(document.getElementById('q2').value);
    const q3 = parseInt(document.getElementById('q3').value);
    
    // Normalize Q3 (Grades check frequency) - High number means high anxiety/avoidance
    let q3_score;
    if (q3 >= 7) {
        q3_score = 1; // High avoidance (score low)
    } else if (q3 >= 3) {
        q3_score = 3; // Moderate awareness
    } else {
        q3_score = 5; // Low avoidance / good management
    }

    const totalScore = q1 + q2 + q3_score;
    
    // 2. Determine Persona based on Score
    let personaTitle, description, advice;

    if (totalScore <= 6) {
        // Low Score (High procrastination)
        personaTitle = "The Adrenaline Junkie";
        description = "You operate exclusively on panic and last-minute caffeine highs. You are highly skilled at justifying delaying work by doing literally anything else. You believe the pressure is what makes the diamond (the diamond being a barely passable assignment).";
        advice = "Try the **'5-Minute Rule'**: Commit to working for just 5 minutes. If you still hate it, stop. Usually, inertia takes over. Also, use a site blocker (like Freedom) to cut off the internet life support during study sprints.";
    } else if (totalScore <= 10) {
        // Moderate Score (Avoidance/Distraction)
        personaTitle = "The Controlled Distractor";
        description = "You have good intentions, but you frequently fall into productivity traps (like organizing notes for 3 hours instead of writing the paper). Your procrastination is often masked as 'doing important preparation.'";
        advice = "Implement **Time Boxing**: Block off specific, short intervals (e.g., 45 minutes) for deep, focused work, followed by a scheduled 15-minute break. This prevents prep work from expanding into the entire day. Use a visible timer.";
    } else {
        // High Score (Low procrastination)
        personaTitle = "The Strategic Scheduler";
        description = "You're either a myth or a machine. You manage time effectively, prioritizing tasks and maintaining a healthy balance. Your main weakness is probably judging the Adrenaline Junkies.";
        advice = "Your challenge is often **Burnout**. Make sure you schedule fun/rest time with the same commitment you schedule studying. Look into the 'Eisenhower Matrix' to optimize your time on truly important vs. merely urgent tasks.";
    }

    // 3. Display Results
    document.getElementById('persona-title').textContent = personaTitle;
    document.getElementById('persona-description').textContent = description;
    document.getElementById('persona-advice').textContent = advice;
    
    const resultsSection = document.getElementById('results-section');
    resultsSection.classList.remove('d-none');
    
    // Scroll smoothly to the results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
});