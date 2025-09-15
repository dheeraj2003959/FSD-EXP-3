const scriptURL = “ paste your GOOGLE APPSCRIPT DEPLOYMENT URL HERE”; 
  const form = document.getElementById("myForm"); //make sure your form ID is 
“myForm” in index.html 
 
  form.addEventListener("submit", (e) => { 
    e.preventDefault(); 
    const formData = new FormData(form); 
 
    fetch(scriptURL, { method: "POST", body: formData }) 
      .then((response) => { 
        alert("Submitted Successfully!"); 
        form.reset(); // clear form after success 
      }) 
      .catch((error) => { 
        alert("Something went wrong. Please try again!"); 
        console.error("Error!", error.message); 
      }); 
  });