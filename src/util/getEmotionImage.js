import emotion1 from "./../assets/book1.svg";
import emotion2 from "./../assets/book2.svg";
import emotion3 from "./../assets/book3.svg";
import emotion4 from "./../assets/book4.svg";
import emotion5 from "./../assets/book5.svg";

export function getEmotionImage(emotionId) {
  switch (emotionId) {
    case 1: return emotion1;
    case 2: return emotion2;
    case 3: return emotion3;
    case 4: return emotion4;
    case 5: return emotion5;
    default: return null;
  }
}
