// Auto-scroll skills groups
document.addEventListener('DOMContentLoaded', function() {
  const skillsGroups = document.querySelector('.skills-groups');
  
  if (!skillsGroups) return;

  let scrollDirection = 1; // 1 = down, -1 = up
  let scrollPosition = 0;
  const scrollSpeed = 0.5; // pixels per frame
  const scrollDelay = 2000; // pause 2 seconds at top/bottom before reversing
  let isAtEnd = false;
  let isAtStart = false;

  function autoScroll() {
    scrollPosition += scrollDirection * scrollSpeed;

    // Get scroll dimensions
    const maxScroll = skillsGroups.scrollHeight - skillsGroups.clientHeight;

    // Check boundaries and reverse direction
    if (scrollPosition >= maxScroll) {
      scrollPosition = maxScroll;
      isAtEnd = true;
      scrollDirection = -1; // Start scrolling up
      
      // Pause at bottom
      setTimeout(() => {
        isAtEnd = false;
      }, scrollDelay);
    } else if (scrollPosition <= 0) {
      scrollPosition = 0;
      isAtStart = true;
      scrollDirection = 1; // Start scrolling down
      
      // Pause at top
      setTimeout(() => {
        isAtStart = false;
      }, scrollDelay);
    }

    // Apply scroll
    skillsGroups.scrollTop = scrollPosition;

    // Continue animation
    if (!isAtEnd && !isAtStart) {
      requestAnimationFrame(autoScroll);
    } else {
      // Resume after pause
      setTimeout(() => {
        requestAnimationFrame(autoScroll);
      }, scrollDelay);
    }
  }

  // Start auto-scroll
  autoScroll();

  // Optional: Stop auto-scroll when user manually scrolls
  let userScrollTimeout;
  skillsGroups.addEventListener('scroll', function() {
    clearTimeout(userScrollTimeout);
    
    // Resume auto-scroll after 3 seconds of inactivity
    userScrollTimeout = setTimeout(() => {
      scrollPosition = skillsGroups.scrollTop;
      scrollDirection = 1;
      autoScroll();
    }, 3000);
  });
});
