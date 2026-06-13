const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json" 
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Erreur login ❌");
        return;
      }

      // ✅ نخزن التوكن
      localStorage.setItem("token", data.token);

      // ✅ نفك JWT باش ناخذ role
      const payload = JSON.parse(atob(data.token.split(".")[1]));

      // ✅ نخزن role
      localStorage.setItem("role", payload.role);

      // 🔥 Redirect حسب role
      if (payload.role === "admin") {
        window.location = "pages/admin-dashboard.html";
      } else {
        window.location = "pages/student-dashboard.html";
      }

    } catch (error) {
      console.error("Login error:", error);
      alert("Erreur connexion serveur ❌");
    }
  });
}
