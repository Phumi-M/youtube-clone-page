// Account Page JavaScript
// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  
  // Load saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  body.classList.toggle('dark-theme', savedTheme === 'dark');
  updateThemeIcon(savedTheme);
  
  // Theme toggle event
  themeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark ? 'dark' : 'light');
  });
  
  function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
  }
  
  // Tab switching functionality
  const accountTabs = document.querySelectorAll('.account-tab');
  const accountForms = document.querySelectorAll('.account-form');
  
  accountTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      // Remove active class from all tabs and forms
      accountTabs.forEach(t => t.classList.remove('active'));
      accountForms.forEach(f => f.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding form
      this.classList.add('active');
      document.getElementById(targetTab + 'Form').classList.add('active');
    });
  });
  
  // Form submission handling
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const formType = this.closest('.account-form').id;
      
      if (formType === 'loginForm') {
        alert('Sign in functionality would be implemented here!');
      } else {
        alert('Sign up functionality would be implemented here!');
      }
    });
  });
});
