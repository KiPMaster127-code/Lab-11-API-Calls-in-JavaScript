const output = document.getElementById("output");
const fetchBtn = document.getElementById("fetchBtn");
const xhrBtn = document.getElementById("xhrBtn");
const postBtn = document.getElementById("postBtn");
const putBtn = document.getElementById("putBtn");
const deleteBtn = document.getElementById("deleteBtn");
const endpointInput = document.getElementById("endpoint");


fetchBtn.addEventListener("click", async () => {
  const endpoint = endpointInput.value;
  const response = await fetch(`${endpoint}/1`);

  if (response.ok) {
    const data = await response.json();
    output.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
  } else {
    output.innerHTML = `<p style="color:red;">Server error: ${response.status}</p>`;
  }
});


xhrBtn.addEventListener("click", () => {
  const endpoint = endpointInput.value;
  const xhr = new XMLHttpRequest();
  xhr.open("GET", `${endpoint}/2`);
  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      output.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
    } else {
      output.innerHTML = `<p style="color:red;">Server error: ${xhr.status}</p>`;
    }
  };
  xhr.onerror = () => {
    output.innerHTML = `<p style="color:red;">Network error occurred</p>`;
  };
  xhr.send();
});


postBtn.addEventListener("click", async () => {
  const endpoint = endpointInput.value;
  const title = document.getElementById("title").value.trim();
  const body = document.getElementById("body").value.trim();

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ title, body })
  });

  if (response.ok) {
    const data = await response.json();
    output.innerHTML = `<h3>Post Created</h3><p>ID: ${data.id}</p><p>${data.title}</p><p>${data.body}</p>`;
  } else {
    output.innerHTML = `<p style="color:red;">POST failed: ${response.status}</p>`;
  }
});


putBtn.addEventListener("click", () => {
  const endpoint = endpointInput.value;
  const id = document.getElementById("postId").value.trim();
  const title = document.getElementById("title").value.trim();
  const body = document.getElementById("body").value.trim();

  if (!id) {
    output.innerHTML = `<p style="color:orange;">Please enter a Post ID to update.</p>`;
    return;
  }

  const xhr = new XMLHttpRequest();
  xhr.open("PUT", `${endpoint}/${id}`);
  xhr.setRequestHeader("Content-Type", "application/json; charset=UTF-8");
  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      output.innerHTML = `<h3>Updated Post</h3><p>${data.title}</p><p>${data.body}</p>`;
    } else {
      output.innerHTML = `<p style="color:red;">PUT failed: ${xhr.status}</p>`;
    }
  };
  xhr.onerror = () => {
    output.innerHTML = `<p style="color:red;">Network error during PUT</p>`;
  };
  xhr.send(JSON.stringify({ title, body }));
});


deleteBtn.addEventListener("click", async () => {
  const endpoint = endpointInput.value;
  const id = document.getElementById("postId").value.trim();

  if (!id) {
    output.innerHTML = `<p style="color:orange;">Please enter a Post ID to delete.</p>`;
    return;
  }

  const response = await fetch(`${endpoint}/${id}`, { method: "DELETE" });

  if (response.ok) {
    output.innerHTML = `<p style="color:green;">Post ${id} deleted successfully</p>`;
  } else {
    output.innerHTML = `<p style="color:red;">Delete failed: ${response.status}</p>`;
  }
});
