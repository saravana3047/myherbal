// init-autocomplete.js
// Re-usable, scoped autocomplete initializer.
// Works for multiple instances without ID/name collisions.

/**
 * initAutocomplete(containerElement, itemsArray, options)
 * - containerElement: DOM node that wraps an <input> and a suggestions <ul> (or will create one)
 * - itemsArray: array of strings to match against
 * - options: { inputSelector, listSelector, highlight: true, maxItems }
 */
function initAutocomplete(containerElement, itemsArray, options = {}) {
  const inputSelector = options.inputSelector || 'input';
  const listSelector = options.listSelector || '.suggestions';
  const maxItems = options.maxItems || 8;

  const container = containerElement;
  const input = container.querySelector(inputSelector);
  let suggestionsList = container.querySelector(listSelector);

  if (!container || !input) {
    console.warn('Autocomplete init skipped: container or input missing', container, input);
    return null;
  }

  // if suggestions list doesn't exist, create it
  if (!suggestionsList) {
    suggestionsList = document.createElement('ul');
    suggestionsList.className = (listSelector.replace('.', '') || 'suggestions');
    suggestionsList.setAttribute('role', 'listbox');
    suggestionsList.style.display = 'none';
    container.appendChild(suggestionsList);
  }

  let activeIndex = -1;
  let debounceTimer = null;

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }

  function highlightMatch(text, q) {
    if (!q) return escapeHtml(text);
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + q.length);
    const after = text.slice(idx + q.length);
    return `${escapeHtml(before)}<strong>${escapeHtml(match)}</strong>${escapeHtml(after)}`;
  }

  function findMatches(q) {
    if (!q) return [];
    const qq = q.toLowerCase();
    return itemsArray.filter(item => item.toLowerCase().includes(qq)).slice(0, maxItems);
  }

  function clearSuggestions() {
    suggestionsList.innerHTML = '';
    suggestionsList.style.display = 'none';
    activeIndex = -1;
    input.setAttribute('aria-expanded', 'false');
    container.classList.remove('open');
  }

  function renderSuggestions(matches, query) {
    suggestionsList.innerHTML = '';
    activeIndex = -1;
    if (!matches.length) {
      clearSuggestions();
      return;
    }

    const frag = document.createDocumentFragment();
    matches.forEach((m) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.className = 'suggestion-item';
      li.dataset.value = m;
      li.innerHTML = highlightMatch(m, query);
      li.tabIndex = -1;
      li.addEventListener('click', () => {
        input.value = m;
        clearSuggestions();
        input.focus();
        // optional callback: container.dispatchEvent(new CustomEvent('autocomplete-select',{detail:m}));
      });
      frag.appendChild(li);
    });
    suggestionsList.appendChild(frag);
    suggestionsList.style.display = ''; // let CSS decide (block/auto)
    input.setAttribute('aria-expanded', 'true');
    container.classList.add('open');
  }

  function updateActiveItem() {
    const nodes = Array.from(suggestionsList.querySelectorAll('li'));
    nodes.forEach((n, i) => n.classList.toggle('active', i === activeIndex));
    if (activeIndex >= 0 && nodes[activeIndex]) {
      nodes[activeIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  // Input events (debounced)
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const v = input.value.trim();
      if (!v) { clearSuggestions(); return; }
      const matches = findMatches(v);
      renderSuggestions(matches, v);
    }, 120);
  });

  // Keyboard navigation
  input.addEventListener('keydown', (e) => {
    const nodes = suggestionsList.querySelectorAll('li');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!nodes.length) return;
      activeIndex = Math.min(activeIndex + 1, nodes.length - 1);
      updateActiveItem();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!nodes.length) return;
      activeIndex = Math.max(activeIndex - 1, 0);
      updateActiveItem();
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && nodes[activeIndex]) {
        e.preventDefault();
        const val = nodes[activeIndex].dataset.value;
        input.value = val;
        clearSuggestions();
      }
      // else let form submit if you want
    } else if (e.key === 'Escape') {
      clearSuggestions();
    }
  });

  // Click delegation inside list
  suggestionsList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const v = li.dataset.value;
    if (v) {
      input.value = v;
      clearSuggestions();
      input.focus();
    }
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      clearSuggestions();
    }
  });

  // Accessibility attributes
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  // ensure input references the list if it has an id
  if (!suggestionsList.id) suggestionsList.id = 'ac-list-' + Math.random().toString(36).slice(2,9);
  input.setAttribute('aria-controls', suggestionsList.id);
  suggestionsList.setAttribute('role', 'listbox');

  return {
    container, input, suggestionsList, clear: clearSuggestions, render: renderSuggestions
  };
}

// ---------- Initialize all autocompletes on the page ---------- //
// Example: initialize any container with class .autocomplete-container
document.addEventListener('DOMContentLoaded', () => {
  // 1) initialize any .autocomplete-container using the small cities list
  document.querySelectorAll('.autocomplete-container').forEach(node => {
    initAutocomplete(node, [
      "Chennai","Coimbatore","Madurai","Bangalore","Hyderabad",
      "Mumbai","Delhi","Kolkata","Pune","Ahmedabad"
    ]);
  });

  // 2) initialize the '#autocomplete' container (the search bar) if present
  const searchContainer = document.getElementById('autocomplete');
  if (searchContainer) {
    initAutocomplete(searchContainer, [
      "Paracetamol","Amoxicillin","Cetirizine","Pantoprazole","Azithromycin",
      "Metformin","Atorvastatin","Aspirin","Omeprazole","Ibuprofen",
      "Vitamin C","Doxycycline","Losartan","Levothyroxine","Cefixime",
      "Ranitidine","Clarithromycin","Fluconazole","Salbutamol","Diclofenac"
    ]);
  }
});
// -----product -----//
$('#product-list').owlCarousel({
    loop:true,
    margin:10,
    nav:true,
    dots:false,
    autoplay:true,
    responsive:{
        0:{
            items:1.5,
            margin:5,
            nav:false,
            dots:true,
        },
         500:{
            items:3,
            margin:5,
            dots:true,
             nav:false,
        },
        600:{
            items:3,
             dots:true,
             nav:false,
        },
        1000:{
            items:5,
             dots:false,

        },
        1300:{
            items:6
        }
    }
})
$('#testimonial').owlCarousel({
    loop:true,
    margin:10,
    nav:false,
    dots:true,
    autoplay:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:2
        },
        1000:{
            items:3.5
        }
    }
})
$('#offer-banner').owlCarousel({
    loop:false,
    margin:10,
    nav:false,
    dots:true,
    autoplay:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:2
        }
    }
})


// ------header shrink js ------//
	$(document).on("scroll", function(){
		if
      ($(document).scrollTop() > 100){
		  $("header").addClass("shrink");
		}
		else
		{
			$("header").removeClass("shrink");
		}
	});



  

function w3AddClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    if (arr1.indexOf(arr2[i]) == -1) {element.className += " " + arr2[i];}
  }
}

function w3RemoveClass(element, name) {
  var i, arr1, arr2;
  arr1 = element.className.split(" ");
  arr2 = name.split(" ");
  for (i = 0; i < arr2.length; i++) {
    while (arr1.indexOf(arr2[i]) > -1) {
      arr1.splice(arr1.indexOf(arr2[i]), 1);     
    }
  }
  element.className = arr1.join(" ");
}

// Add active class to the current button (highlight it)
 


  