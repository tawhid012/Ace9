// Premium Ace9 Landing Page - Enhanced JS
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mainHeader = document.getElementById('mainHeader');
  const openSample = document.getElementById('openSample');
  const modal = document.getElementById('sampleModal');
  const closeModal = document.getElementById('closeModal');
  const stickyBuy = document.getElementById('stickyBuy');
  const faqToggles = document.querySelectorAll('.faq-toggle');

  // Premium Header - Scroll shadow effect
  let scrollTimeout;
  window.addEventListener('scroll', ()=>{
    clearTimeout(scrollTimeout);
    if(window.scrollY > 10){
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle with hamburger animation
  if(navToggle && mobileMenu){
    navToggle.addEventListener('click', (e)=>{
      e.stopPropagation();
      const isOpen = mobileMenu.style.display === 'block';
      
      if(isOpen){
        mobileMenu.style.display = 'none';
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.style.display = 'block';
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', ()=>{
        mobileMenu.style.display = 'none';
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e)=>{
      if(!navToggle.contains(e.target) && !mobileMenu.contains(e.target)){
        mobileMenu.style.display = 'none';
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Sample modal
  if(openSample && modal){
    openSample.addEventListener('click', ()=>{
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden','false');
    })
  }
  if(closeModal && modal){
    closeModal.addEventListener('click', ()=>{
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden','true');
    })
  }
  // Close modal on overlay click
  if(modal){
    modal.addEventListener('click', (e)=>{
      if(e.target === modal){
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden','true');
      }
    })
  }

  // Sticky mobile buy button - show on scroll
  if(stickyBuy){
    const pricingSection = document.getElementById('pricing');
    window.addEventListener('scroll', ()=>{
      if(pricingSection){
        const rect = pricingSection.getBoundingClientRect();
        if(rect.top > window.innerHeight){
          stickyBuy.classList.remove('hidden');
        } else {
          stickyBuy.classList.add('hidden');
        }
      }
    })
  }

  // FAQ accordion toggle
  faqToggles.forEach(toggle => {
    toggle.addEventListener('click', ()=>{
      const item = toggle.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const icon = toggle.querySelector('.faq-icon');
      
      // Close other items
      document.querySelectorAll('.faq-item').forEach(other => {
        if(other !== item){
          const otherContent = other.querySelector('.faq-content');
          const otherIcon = other.querySelector('.faq-icon');
          otherContent.classList.add('hidden');
          otherIcon.textContent = '+';
        }
      })
      
      // Toggle current item
      content.classList.toggle('hidden');
      icon.textContent = content.classList.contains('hidden') ? '+' : '−';
    })
  })

  // Set current year
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;
});

