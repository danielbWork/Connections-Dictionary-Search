console.log("content");

const NUM_OF_OPTIONS = 16;
const INNER_CARD = "#inner-card-";
const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent,
  );

/**
 *  Handles wait until user actually enters the game screen
 * @returns
 */
function waitForInnerCard() {
  return new Promise((resolve) => {
    const interval = setInterval(() => {
      const element = document.querySelector(INNER_CARD + "0");
      if (element) {
        clearInterval(interval);
        resolve(element);
      }
    }, 100);
  });
}

/**
 * Put the long on click listener to the elements
 */
function editParentElements() {
  for (let index = 0; index < NUM_OF_OPTIONS; index++) {
    let elem = document.querySelector(INNER_CARD + index);
    if (!(elem instanceof HTMLInputElement)) {
      continue;
    }

    let timer = undefined;

    let button = elem.parentElement;

    if (isMobile) {
      let handleLongClick = false;

      button.addEventListener("contextmenu", (e) => {
        e.preventDefault(); // Prevents the default right-click/long-press menu
      });

      button.addEventListener("touchstart", () => {
        timer = setTimeout(() => {
          const touchEndEvent = new TouchEvent("touchend", {
            bubbles: true,
            cancelable: true,
            view: window,
          });

          // Dispatch the event to the element
          button.dispatchEvent(touchEndEvent);

          handleLongClick = true;
          browser.runtime.sendMessage({
            action: "createTab",
            url: "https://www.merriam-webster.com/dictionary/" + elem.value,
          });
        }, 800); // 800ms threshold for a "long click"
      });

      button.addEventListener("touchend", () => {
        if (!handleLongClick) {
          clearTimeout(timer);
        }

        handleLongClick = false;
      });

      // Cancel the timer if the mouse leaves the element
      button.addEventListener("touchmove", () => {
        if (!handleLongClick) {
          clearTimeout(timer);
        }
        handleLongClick = false;
      });
    } else {
      // not mobile
      button.addEventListener("mousedown", () => {
        timer = setTimeout(() => {
          browser.runtime.sendMessage({
            action: "createTab",
            url: "https://www.merriam-webster.com/dictionary/" + elem.value,
          });
        }, 800); // 800ms threshold for a "long click"
      });

      // Cancel the timer if the user releases early
      button.addEventListener("mouseup", () => {
        clearTimeout(timer);
      });

      // Cancel the timer if the mouse leaves the element
      button.addEventListener("mouseleave", () => {
        clearTimeout(timer);
      });
    }
  }
}

// Usage
waitForInnerCard().then(editParentElements);
