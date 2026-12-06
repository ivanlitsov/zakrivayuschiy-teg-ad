document.querySelectorAll('.card').forEach((card) => {
  const heart = card.querySelector('.like-icon');
  const iconButton = card.querySelector('.card__icon-button');
  const likeButton = card.querySelector('.card__like-button');
  const buttonText = likeButton.querySelector('.button__text');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let textTimer;

  function toggleLike() {
    const liked = heart.classList.toggle('is-liked');
    const label = liked ? 'Unlike' : 'Like';

    iconButton.setAttribute('aria-pressed', String(liked));
    clearTimeout(textTimer);

    if (reducedMotion.matches) {
      buttonText.textContent = label;
    } else {
      textTimer = setTimeout(() => {
        buttonText.textContent = label;
      }, 500);
    }
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
