// Web3Forms Submission logic
// Clear form on page load/re-visit
window.addEventListener('pageshow', function () {
  document.getElementById('contactForm').reset();
});

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const resultDiv = document.getElementById('form-result');

  resultDiv.style.display = 'block';
  resultDiv.className = 'form-result form-sending';
  resultDiv.innerHTML = 'Sending...';

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: formData
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        resultDiv.className = 'form-result form-success';
        resultDiv.innerHTML = '✅ Message Sent Successfully!';
        this.reset();
      } else {
        resultDiv.className = 'form-result form-error';
        resultDiv.innerHTML = '❌ Something went wrong. Please try again.';
      }

      setTimeout(() => {
        resultDiv.style.display = 'none';
      }, 5000);
    })
    .catch(error => {
      resultDiv.className = 'form-result form-error';
      resultDiv.innerHTML = '❌ There was an error sending your message.';

      setTimeout(() => {
        resultDiv.style.display = 'none';
      }, 5000);
    });
});
