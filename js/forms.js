function checkPlanForm() {
  const planForm = document.querySelector('.plan__form');
  if (planForm) {
    planForm.addEventListener('submit', function(event) {
      let days = document.querySelector('input[name="days"]:checked');
      let people = document.querySelector('input[name="people"]:checked');
      let rest = document.querySelector('input[name="rest"]:checked');
      if (!days || !people || !rest) {
        event.preventDefault();
        let toast = document.getElementById('toast-plan');
        if (toast) {
          toast.classList.add('toast_visible');
          setTimeout(function() { toast.classList.remove('toast_visible'); }, 3000);
        }
      } else {
        localStorage.setItem('lastDaysCount', days.value);
      }
    });
  }
}

function initSearchForm() {
  const searchForm = document.querySelector('.search__form');
  if (searchForm) {
    searchForm.addEventListener('submit', function(event) {
      let climate = document.querySelector('input[name="climate"]:checked');
      let place = document.querySelector('input[name="place"]:checked');
      let budget = document.querySelector('input[name="budget"]:checked');
      if (!climate || !place || !budget) {
        event.preventDefault();
        let toast = document.getElementById('toast');
        if (toast) {
          toast.classList.add('toast_visible');
          setTimeout(function() { toast.classList.remove('toast_visible'); }, 3000);
        }
      }
    });
  }
}

function initContactForm() {
  const form = document.querySelector('.contact__form');
  if (!form) return;
  form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const toast = document.getElementById('toast-contact');
    if (name === '' || email === '' || email.indexOf('@') === -1) {
      if (toast) {
        toast.style.backgroundColor = '#d9534f';
        toast.textContent = 'Пожалуйста, заполните имя и корректный Email';
        toast.classList.add('toast_visible');
        setTimeout(function() {
          toast.classList.remove('toast_visible');
        }, 3000);
      }
    } else {
      form.reset();
      if (toast) {
        toast.style.backgroundColor = '#5cb85c';
        toast.textContent = 'Спасибо! Ваше сообщение отправлено.';
        toast.classList.add('toast_visible');
        setTimeout(function() {
          toast.classList.remove('toast_visible');
        }, 3000);
      }
    }
  });
}
