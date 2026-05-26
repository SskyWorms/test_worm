document.addEventListener('DOMContentLoaded',()=>{
  // Toggle Q&A answers
  const cards = Array.from(document.querySelectorAll('.question-card'));
  cards.forEach(card=>{
    const header = card.querySelector('.question-header');
    const answer = card.querySelector('.answer');
    const toggle = () => {
      const expanded = header.getAttribute('aria-expanded') === 'true';
      header.setAttribute('aria-expanded', String(!expanded));
      if (expanded) answer.hidden = true; else answer.hidden = false;
    };
    header.addEventListener('click', toggle);
    header.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  // Search/filter
  const search = document.getElementById('search');
  if (search){
    search.addEventListener('input', ()=>{
      const q = search.value.trim().toLowerCase();
      cards.forEach(card=>{
        const title = card.dataset.title.toLowerCase();
        const tags = card.dataset.tags.toLowerCase();
        const matches = q === '' || title.includes(q) || tags.includes(q);
        card.style.display = matches ? '' : 'none';
      });
    });
  }
});

