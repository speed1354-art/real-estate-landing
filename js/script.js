const cards = Array.from(document.querySelectorAll('.orbit-card'));
const topButton = document.getElementById('topButton');

const propertyModal = document.getElementById('propertyModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalImage = document.getElementById('modalImage');

const total = cards.length;

let baseAngle = 90;
let targetAngle = 90;
let isWaiting = true;
let activeIndex = 0;

const moveSpeed = 0.035;
const stayTime = 1600;

const propertyDetails = {
  1: {
    title: '강남구 역삼동 원룸',
    description: '강남권 직장인에게 적합한 원룸 매물입니다. 교통, 생활 편의시설 접근성이 좋은 조건으로 상담 시 상세 금액과 입주 가능일을 안내드립니다.',
    imageClass: 'modal-bg-1'
  },
  2: {
    title: '송파구 잠실동 원룸',
    description: '잠실 생활권을 원하는 분께 적합한 원룸 매물입니다. 주변 인프라와 이동 동선을 고려해 조건별로 비교 안내드립니다.',
    imageClass: 'modal-bg-2'
  },
  3: {
    title: '마포구 합정동 원룸',
    description: '합정역 인근 생활권을 찾는 분께 추천되는 매물입니다. 관리비, 옵션, 입주 가능 시점은 상담 시 확인 후 안내드립니다.',
    imageClass: 'modal-bg-3'
  },
  4: {
    title: '성동구 성수동 투룸',
    description: '성수동 생활권의 투룸 매물입니다. 1인 거주부터 2인 거주까지 조건에 맞춰 상담 가능합니다.',
    imageClass: 'modal-bg-4'
  },
  5: {
    title: '건대입구 오피스텔',
    description: '건대입구 인근 오피스텔 매물입니다. 교통 접근성과 주변 상권을 함께 고려해 안내드립니다.',
    imageClass: 'modal-bg-5'
  },
  6: {
    title: '신림동 풀옵션 원룸',
    description: '풀옵션 구성을 원하는 분께 적합한 원룸 매물입니다. 예산과 입주 일정에 맞춰 유사 매물도 함께 추천드립니다.',
    imageClass: 'modal-bg-6'
  }
};

function getOrbitSize() {
  const isMobile = window.innerWidth <= 768;

  if (isMobile) {
    return {
      radiusX: 165 + total * 18,
      radiusY: 90 + total * 7,
      baseScale: Math.max(0.38, 0.86 - total * 0.055)
    };
  }

  return {
    radiusX: 280 + total * 35,
    radiusY: 120 + total * 12,
    baseScale: Math.max(0.35, 0.9 - total * 0.07)
  };
}

function updateCards() {
  const { radiusX, radiusY, baseScale } = getOrbitSize();

  let maxDepth = -1;
  let currentActiveIndex = 0;

  cards.forEach((card, index) => {
    const angle = baseAngle + index * (360 / total);
    const rad = angle * Math.PI / 180;

    const x = Math.cos(rad) * radiusX;
    const y = Math.sin(rad) * radiusY;

    const depth = (y + radiusY) / (radiusY * 2);

    if (depth > maxDepth) {
      maxDepth = depth;
      currentActiveIndex = index;
    }

    const scale = baseScale + depth * 0.4;
    const opacity = 0.16 + depth * 0.84;
    const blur = (1 - depth) * 5;
    const zIndex = Math.round(depth * 100);

    card.style.transform = `
      translate(-50%, -50%)
      translate3d(${x}px, ${y}px, 0)
      scale(${scale})
    `;

    card.style.opacity = opacity.toFixed(3);
    card.style.filter = `blur(${blur.toFixed(2)}px)`;
    card.style.zIndex = zIndex;
  });

  if (activeIndex !== currentActiveIndex) {
    cards[activeIndex]?.classList.remove('is-active');
    cards[currentActiveIndex]?.classList.add('is-active');
    activeIndex = currentActiveIndex;
  }
}

function moveToNextCard() {
  targetAngle -= 360 / total;
  isWaiting = false;
}

function animate() {
  if (!isWaiting) {
    const diff = targetAngle - baseAngle;
    baseAngle += diff * moveSpeed;

    if (Math.abs(diff) < 0.2) {
      baseAngle = targetAngle;
      isWaiting = true;
      window.setTimeout(moveToNextCard, stayTime);
    }
  }

  updateCards();
  window.requestAnimationFrame(animate);
}

function openPropertyModal(id) {
  const property = propertyDetails[id];

  if (!property || !propertyModal) return;

  modalTitle.textContent = property.title;
  modalDescription.textContent = property.description;

  modalImage.className = 'property-modal-image';
  modalImage.classList.add(property.imageClass);

  propertyModal.classList.add('show');
  document.body.classList.add('modal-open');
}

function closePropertyModal() {
  if (!propertyModal) return;

  propertyModal.classList.remove('show');
  document.body.classList.remove('modal-open');
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const id = card.dataset.id;
    openPropertyModal(id);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closePropertyModal);
}

if (propertyModal) {
  propertyModal.addEventListener('click', (event) => {
    if (event.target === propertyModal) {
      closePropertyModal();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePropertyModal();
  }
});

if (topButton) {
  topButton.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

updateCards();
window.setTimeout(moveToNextCard, stayTime);
animate();