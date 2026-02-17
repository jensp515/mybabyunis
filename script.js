const message = `I just wanted to tell you that i love you, i love you so much. I hope your doing well po baby. i know when u have this type mood, you overthink and underestimate yourself and i don't want you to think in that way.\n\nIt's okay to get mad, it's okay to get frustrated but make sure to love yourself. It doesn't bother me, your frustration, your anger, your doubts, and your random jealousness HAHAHA. None of those things bother me. Actually i get more attracted to you because of it. It's amazing that you feel everything so deeply and completely.\n\nSinabi ko na sayo to before. It's not a weakness to be sensitive, to notice what others don't notice, to look at what others overlook. It's a gift, it's beautiful how deeply you feel. I love you at that part of you.\n\nI also want to apologize that added up your frustration. I'm sorry baby pero i really never meant any of it. Sometimes i am just clueless and childish because im so comfortable with na hehehe.\n\nI also notice your having a hard time thinking about your future. Yes the future is really scary, i too is unsure of my future. Pero one thing for sure that you will have a great future. Baby your really talented when you put your mind to it, your masipag, your smart and your talented. The only thing is stopping you is your self doubt. You are a literal sunshine, if you could only realize how bright and beautiful you are. Tapos bigla ka mag tataka bakit nagiging crush ka bigla, hays!\n\nAnd about me, please don't worry. I'm addicted to you na ulit, everything is about you again. I love you so much, my heart screams for you again.\n\nyour a 10/10 because you feel deeply,\nyour a 20/10 because you make people smile,\nyour 30/10 because your love is rare,\nyour 40/10 because you care for things,\nyour 50/10 because your intention is pure and kind,\nyour 60/10 because you work hard for things,\nyour 70/10 because your funny,\nyour 80/10 because your beautiful and talented,\nyour 90/10 because your taste in things is unique,\nyour 100/10 because you are you.\n\nIkaw lang gusto ko palagi and forever. I LOVE YOU SO MUCH BABY, I HOPE SOME OF MY WORDS HELPED YOU HUHUHUHU. BASTA`;
function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";
  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;
    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }
    typeWriter();
  }, 600);
}