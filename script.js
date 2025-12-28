   const yearText = document.getElementById("yearText");
  const preText = document.getElementById("preText");
  const button = document.getElementById("celebrateBtn");

  const gifs = document.querySelectorAll(
    ".kitty-gif, .Unicorn-gif, .Heart-gif, .Ribbon-gif, .Cloud-gif"
  );

  // START ANIMATION ON LOAD
  window.addEventListener("load", () => {
    yearText.style.opacity = "1";

    // shrink after short delay
    setTimeout(() => {
      yearText.classList.add("shrink");
    }, 500);

    // fade in pretext + gifs AFTER shrink finishes
    setTimeout(() => {
      preText.style.opacity = "1";
      gifs.forEach(gif => gif.style.opacity = "1");
      button.classList.add("show");
    }, 2600); // matches 2s shrink
  });

  // Final message element
  const finalMessage = document.getElementById("finalMessage");

  // Preserve full final text and clear for typing effect
  const finalText = (finalMessage.textContent || '').trim();
  finalMessage.textContent = '';

  // BUTTON CLICK → FADE EVERYTHING OUT, THEN SHOW FINAL MESSAGE TYPING
  button.addEventListener("click", () => {
    yearText.classList.add("fade-out");
    preText.classList.add("fade-out");
    button.classList.add("fade-out");

    gifs.forEach(gif => gif.classList.add("fade-out"));

    // Wait slightly longer than the fade-out transition, then show and type
    setTimeout(() => {
      finalMessage.classList.add("show", "typing");

      // Type letters one by one
      let i = 0;
      const speed = 70; // ms per character
      const typer = setInterval(() => {
        finalMessage.textContent += finalText.charAt(i) || '';
        i++;
        if (i >= finalText.length) {
          clearInterval(typer);
          // stop cursor
          finalMessage.classList.remove('typing');

          // add floating animation and reveal choice boxes after typing
          finalMessage.classList.add('floating');
          const choices = document.querySelector('.choices');
          if (choices) choices.classList.add('show');
        }
      }, speed);
    }, 1200);
  });

  // --- Box click -> show corresponding card ---
  const box1 = document.getElementById('box1');
  const box2 = document.getElementById('box2');
  const card1 = document.getElementById('card1');
  const card2 = document.getElementById('card2');
  const overlay = document.getElementById('overlay');

  function showCard(card) {
    overlay.classList.add('show');
    card.classList.add('show');
    card.setAttribute('aria-hidden', 'false');
    // hide final message and choice boxes while card is open
    try {
      if (finalMessage) finalMessage.classList.add('fade-out');
      const choicesEl = document.querySelector('.choices');
      if (choicesEl) {
        choicesEl.classList.remove('show');
        choicesEl.classList.add('fade-out');
      }
      if (button) button.classList.add('fade-out');
    } catch (e) {}
  }
  function hideCard(card) {
    overlay.classList.remove('show');
    card.classList.remove('show');
    card.setAttribute('aria-hidden', 'true');
    // restore final message and choices when card is closed
    try {
      if (finalMessage) finalMessage.classList.remove('fade-out');
      const choicesEl = document.querySelector('.choices');
      if (choicesEl) {
        choicesEl.classList.remove('fade-out');
        choicesEl.classList.add('show');
      }
      // keep the celebrate button hidden; do not remove its fade-out
    } catch (e) {}
  }

  box1.addEventListener('click', () => showCard(card1));
  box2.addEventListener('click', () => showCard(card2));

  // close buttons
  document.querySelectorAll('.close-card').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = btn.getAttribute('data-target');
      const target = document.getElementById(targetId);
      if (target) hideCard(target);
    });
  });

  // click on overlay closes any open cards (use hideCard to restore UI)
  overlay.addEventListener('click', () => {
    [card1, card2].forEach(c => hideCard(c));
  });
