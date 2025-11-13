window.addEventListener("click", (e) => {
  if (e.target.dataset.action === "delete") {
    const userId = e.target.id;

    console.log("userid", userId);

    fetch(`http://localhost:5050/${userId}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((res) => {
        window.location.reload();
      });
  }
});
