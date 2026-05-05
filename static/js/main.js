document.addEventListener("DOMContentLoaded", () => {
  const alerts = document.querySelectorAll(".alert");
  alerts.forEach((alert) => {
    window.setTimeout(() => {
      if (window.bootstrap) {
        const instance = bootstrap.Alert.getOrCreateInstance(alert);
        instance.close();
      }
    }, 4500);
  });
});
