// 1. Mentor Cards Filter Engine
function filterMentors(category) {
    const cards = document.querySelectorAll('.mentor-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Reset active button state styles
    buttons.forEach(btn => {
        btn.classList.remove('bg-purple-600', 'text-white');
        btn.classList.add('bg-gray-100', 'text-gray-600');
    });

    // Set current active button style
    const activeBtn = document.getElementById(`btn-${category}`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-gray-100', 'text-gray-600');
        activeBtn.classList.add('bg-purple-600', 'text-white');
    }

    // Show/Hide filter cards smoothly
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            setTimeout(() => card.style.opacity = '1', 50);
        } else {
            card.style.opacity = '0';
            card.style.display = 'none';
        }
    });
}

// 2. Interaction Modal Functionality
const modal = document.getElementById('interactionModal');
const modalNameSpan = document.getElementById('modalMentorName');

function openModal(mentorName) {
    modalNameSpan.textContent = mentorName;
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
}

function closeModal() {
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

function handleInteractionSubmit(event) {
    event.preventDefault();
    alert(`Success! Your interaction request has been sent to ${modalNameSpan.textContent}. They will reach out to your profile dashboard shortly.`);
    closeModal();
    event.target.reset();
}

// 3. Dynamic Interactive Review Engine
function handleReviewSubmit(event) {
    event.preventDefault();
    const nameInput = document.getElementById('reviewName');
    const textInput = document.getElementById('reviewText');
    const reviewsContainer = document.getElementById('reviewsContainer');

    // Create a custom initials bubble marker
    const initials = nameInput.value.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || "U";

    // Constructing clean dynamic review HTML structure
    const reviewHtml = `
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-purple-200 flex flex-col justify-between transform scale-95 opacity-0 transition-all duration-500">
            <div>
                <div class="flex text-amber-400 mb-3"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                <p class="text-gray-600 text-sm italic">"${textInput.value}"</p>
            </div>
            <div class="mt-6 flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full flex items-center justify-center font-bold text-white text-xs">${initials}</div>
                <div>
                    <h5 class="text-sm font-bold text-gray-900">${nameInput.value}</h5>
                    <p class="text-xs text-purple-500 font-medium">Verified Active Mentee</p>
                </div>
            </div>
        </div>
    `;

    // Inject block element instantly into container view grid
    reviewsContainer.insertAdjacentHTML('afterbegin', reviewHtml);
    
    // Apply visual transitions smoothly
    const newReview = reviewsContainer.firstElementChild;
    setTimeout(() => {
        newReview.classList.remove('scale-95', 'opacity-0');
        newReview.classList.add('scale-100', 'opacity-100');
    }, 50);

    // Clear tracking fields
    event.target.reset();
}