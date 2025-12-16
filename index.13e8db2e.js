document.querySelectorAll("form input").forEach(function(e){var t=document.createElement("label");t.classList.add("field-label"),t.setAttribute("for",e.getAttribute("id")),t.textContent=e.getAttribute("name"),e.parentNode.insertBefore(t,e);var r=e.name.charAt(0).toUpperCase()+e.name.slice(1);e.setAttribute("placeholder",r)});
//# sourceMappingURL=index.13e8db2e.js.map
