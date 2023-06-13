import { firebase } from "../Firebase";
import { validateEmail } from "./Validation";
import { Alert } from "react-native";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
const LearnTypes = [
  "MchooseWithImg",
  "MchooseWithOutImg",
  "Typing",
  "Listening",
];
export function solveData(item) {
  if (item) {
    const datas = Object.keys(item).map((key, index) => ({
      id: key,
      ...item[key],
    }));
    return datas;
  }
}
export function getProgress(lessons, index, userData) {
  j = 0;
  const newData = solveData(lessons);
  const length = newData.length;

  for (i = 0; i < length; i++) {
    if (userData[index] !== undefined) {
      if (userData[index]["word"][newData[i].id] !== undefined) {
        if (userData[index]["word"][newData[i].id].isComplete) {
          j += 1;
        }
      }
    }
  }

  return j;
}
export function CheckValue(index, les, userData) {
  let i = 0;
  if (index) {
    if (userData[index] !== undefined) {
      if (userData[index].word[les] !== undefined) {
        i = userData[index].word[les].value;
      }
    }
  }
  return i;
}

export function ChangeColor(index, les, userData) {
  let i = "indigo";
  if (index) {
    if (userData[index] !== undefined) {
      if (userData[index].word[les] !== undefined) {
        if (userData[index].word[les].value > 4) {
          i = "gold";
        }
      }
    }
  }
  return i;
}
export function Speak(text) {
  if (text) {
    Speech.getAvailableVoicesAsync().then;
    Speech.isSpeakingAsync()
      .then((e) => {
        Speech.speak(text, {
          rate: 1.0,
          language: "en",
        });
      })
      .catch((e) => {
        Speech.stop();
      });
  }
}
export function handSelect(id, text, CTX) {
  if (CTX.id === id) {
    CTX.setIds("");
    Speech.stop();
  } else {
    Speech.stop();
    CTX.setIds(id);
    Speak(text);
  }
}
export const playSoundCorrect = async () => {
  const soundObject = new Audio.Sound();
  try {
    await soundObject.loadAsync(require("../assets/sound/correct.mp3"));
    await soundObject.playAsync();
  } catch (error) {
    console.log(error);
  }
};
export const playSoundWrong = async () => {
  const soundObject = new Audio.Sound();
  try {
    await soundObject.loadAsync(require("../assets/sound/wrong.mp3"));
    await soundObject.playAsync();
  } catch (error) {
    console.log(error);
  }
};
export const playFinalSound = async () => {
  const soundObject = new Audio.Sound();
  try {
    await soundObject.loadAsync(require("../assets/sound/congract.mp3"));
    await soundObject.playAsync();
  } catch (error) {
    console.log(error);
  }
};

export function removedDotsAndSpaces(str) {
  if (str === undefined) {
    return;
  } else {
    const removedDotsAndSpaces = str.replace(/[.\s?؟!]/g, "");
    return removedDotsAndSpaces.toLowerCase();
  }
}

export function Check(
  answer,
  choosing,
  randomNum,
  CTX,
  setTakenNumber,
  setisCheck,
  setIscorrect,
  setProgress
) {
  for (i = 0; i < answer.length; i++) {
    if (CTX.id == answer[i].id) {
      if (
        choosing[randomNum].questionType === "en" &&
        removedDotsAndSpaces(answer[i].en) ===
          removedDotsAndSpaces(choosing[randomNum].question)
      ) {
        setisCheck(true);
        setIscorrect(true);
        setTakenNumber((c) => [...c, choosing[randomNum].id]);
        setProgress((c) => c + 1 / choosing.length);
        playSoundCorrect();
      } else {
        if (
          removedDotsAndSpaces(answer[i].ku) ===
          removedDotsAndSpaces(choosing[randomNum].question)
        ) {
          playSoundCorrect();
          setTakenNumber((c) => [...c, choosing[randomNum].id]);
          setProgress((c) => c + 1 / choosing.length);
          setisCheck(true);
          setIscorrect(true);
        } else {
          playSoundWrong();
          setisCheck(true);
          setIscorrect(false);
        }
      }
    }
  }
}

export function SubmitWriting(
  e,
  choosing,
  randomNum,
  setTakenNumber,
  setisCheck,
  setIscorrect,
  correctAnswer,
  setProgress,
  LearningType,
  answer
) {
  if (e) {
    if (LearningType === "Listening") {
      if (
        removedDotsAndSpaces(e) ===
        removedDotsAndSpaces(choosing[randomNum].question)
      ) {
        playSoundCorrect();
        setProgress((c) => c + 1 / choosing.length);
        setIscorrect(true);
        setisCheck(true);
        setTakenNumber((c) => [...c, choosing[randomNum].id]);
        return;
      } else {
        playSoundWrong();
        setisCheck(true);
        setIscorrect(false);
        return;
      }
    } else {
      if (removedDotsAndSpaces(choosing[randomNum].questionType) === "en") {
        if (removedDotsAndSpaces(e) === removedDotsAndSpaces(correctAnswer)) {
          playSoundCorrect();
          setTakenNumber((c) => [...c, choosing[randomNum].id]);
          setProgress((c) => c + 1 / choosing.length);
          setIscorrect(true);
          setisCheck(true);
          return;
        } else {
          playSoundWrong();
          setisCheck(true);
          setIscorrect(false);
          return;
        }
      } else {
        for (let index = 0; index < answer.length; index++) {
          if (answer[index].alternative) {
            const alternative = solveData(answer[index].alternative);
            if (
              alternative.some(
                (item) =>
                  removedDotsAndSpaces(item.value) === removedDotsAndSpaces(e)
              )
            ) {
              playSoundCorrect();
              setProgress((c) => c + 1 / choosing.length);
              setIscorrect(true);
              setisCheck(true);
              setTakenNumber((c) => [...c, choosing[randomNum].id]);
              return;
            } else {
              playSoundWrong();
              setisCheck(true);
              setIscorrect(false);
              return;
            }
          } else {
            if (
              removedDotsAndSpaces(e) === removedDotsAndSpaces(correctAnswer)
            ) {
              playSoundCorrect();
              setProgress((c) => c + 1 / choosing.length);
              setIscorrect(true);
              setisCheck(true);
              setTakenNumber((c) => [...c, choosing[randomNum].id]);
              return;
            } else {
              playSoundWrong();
              setisCheck(true);
              setIscorrect(false);
              return;
            }
          }
        }
      }
    }
  }
}
export function OnShowModal(
  setIsTaken,
  isTaken,
  isGet,
  CTX,
  setTranslation,
  setisCheck,
  setIsGet,
  SlideOut
) {
  SlideOut();
  setIsGet(false);
  setIsTaken(!isTaken);
  if (!isGet) {
    setIsTaken(!isTaken);
  } else {
    setisCheck(false);
    CTX.setIds("");
    setTranslation("");
  }
}
export function setChoose(words, levelID) {
  const NewArray = [];
  for (i = 0; i < words.length; i++) {
    if (
      removedDotsAndSpaces(words[i].levelID) === removedDotsAndSpaces(levelID)
    ) {
      NewArray.push(words[i]);
    }
  }
  return shuffleArray(NewArray);
}

export function getLimitedChoose(array, count, question) {
  const shuffled = array.sort(() => 0.5 - Math.random()); // Create a copy of the array to avoid modifying the original array
  const trimmedQuestion = question.trim();
  let filteredArray = shuffled.filter(
    (element) =>
      removedDotsAndSpaces(element.en.trim()) ===
        removedDotsAndSpaces(trimmedQuestion) ||
      removedDotsAndSpaces(element.ku.trim()) ===
        removedDotsAndSpaces(trimmedQuestion)
  );

  if (!shuffled.includes(filteredArray[0])) {
    if (filteredArray.length > 0) {
      shuffled.shift();
      shuffled.splice(0, 0, filteredArray[0]);
      return shuffled.slice(0, count);
    } else {
      filteredArray = shuffled.filter(
        (element) =>
          removedDotsAndSpaces(element.en.trim()) ===
            removedDotsAndSpaces(trimmedQuestion) ||
          removedDotsAndSpaces(element.ku.trim()) ===
            removedDotsAndSpaces(trimmedQuestion)
      );
      shuffled.shift();
      shuffled.splice(0, 0, filteredArray[0]);
      return shuffled.slice(0, count);
    }
  } else {
    // alert(JSON.stringify(filteredArray[0]))
    return shuffled.slice(0, count);
  }
}

export function checkAnswer(answer, trimmedQuestion) {
  const a = getLimitedChoose(answer, 4, trimmedQuestion).filter(
    (element) =>
      removedDotsAndSpaces(element.en.trim()) ===
        removedDotsAndSpaces(trimmedQuestion) ||
      removedDotsAndSpaces(element.ku.trim()) ===
        removedDotsAndSpaces(trimmedQuestion)
  );
  if (a) {
    return true;
  } else {
    return false;
  }
}
export function randomChoose(
  choosing,
  takenNumber,
  setIsTaken,
  setRandomNum,
  isTaken,
  setIsGet,
  setCorrectAnswer,
  answer,
  setLearnType,
  slideIn,
  nav
) {
  const i = Math.trunc(Math.random() * choosing.length);
  if (takenNumber.length === choosing.length) {
    nav.goBack();
    playFinalSound();
  } else if (!takenNumber.includes(choosing[i].id)) {
    if (answer.length > 0) {
      const index = Math.trunc(Math.random() * LearnTypes.length);
      if (
        choosing[i].questionType === "en" &&
        LearnTypes[index] === "MchooseWithImg"
      ) {
        setIsTaken(!isTaken);
        return;
      } else if (
        choosing[i].questionType === "en" &&
        LearnTypes[index] === "Listening"
      ) {
        let is = false;
        for (let j = 0; j < answer.length; j++) {
          if (
            removedDotsAndSpaces(answer[j].en) ===
            removedDotsAndSpaces(choosing[i].question)
          ) {
            setCorrectAnswer(answer[j].en);
            is = true;
            setIsGet(true);
          }
          if (!is && j + 1 === answer.length) {
            setIsTaken(!isTaken);
            setIsGet(false);
            return;
          }
        }
        if (is) {
          setRandomNum(i);
          setLearnType(LearnTypes[index]);
          slideIn();
        }
      } else if (
        choosing[i].questionType === "ku" &&
        LearnTypes[index] === "Listening"
      ) {
        setIsTaken(!isTaken);
        return;
      } else {
        if (choosing[i].questionType === "en") {
          let hass = false;
          for (let j = 0; j < answer.length; j++) {
            if (
              removedDotsAndSpaces(answer[j].en) ===
              removedDotsAndSpaces(choosing[i].question)
            ) {
              setCorrectAnswer(answer[j].ku);
              hass = true;
              setIsGet(true);
            }
            if (!hass && j + 1 === answer.length) {
              setIsTaken(!isTaken);
              setIsGet(false);
              return;
            }
          }
          if (hass) {
            setRandomNum(i);
            setLearnType(LearnTypes[index]);
            slideIn();
          }
        } else {
          let has = false;
          for (let j = 0; j < answer.length; j++) {
            if (
              removedDotsAndSpaces(answer[j].ku) ===
              removedDotsAndSpaces(choosing[i].question)
            ) {
              setCorrectAnswer(answer[j].en);
              has = true;
              setIsGet(true);
            }
            if (!has && j + 1 === answer.length) {
              setIsTaken(!isTaken);
              setIsGet(false);
              return;
            }
          }
          if (has) {
            setRandomNum(i);
            setLearnType(LearnTypes[index]);
            slideIn();
          }
        }
      }
    } else {
      setIsTaken(!isTaken);
      return;
    }
  } else {
    setIsTaken(!isTaken);
    return;
  }
}
export const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[randomIndex]] = [newArray[randomIndex], newArray[i]];
  }
  return newArray;
};
export function fixlevelName(n) {
  let name = "";
  switch (n.toLowerCase()) {
    case "level1":
      name = "ئاستێ سەرەتایی";
      break;
    case "level2":
      name = "ئاستێ ناڤنجیێ";
      break;
    case "level3":
      name = "ئاستێ هەرەباش";
      break;
  }
  return name;
}
export function SignUps(
  _email,
  _pass,
  _fname,
  _lname,
  setMsg,
  setVisibile,
  setShowLoad,
  setIsuserRegister
) {
  setVisibile(false);
  if (_fname.length > 0) {
    if (_lname.length > 0) {
      if (_email.length > 0) {
        if (_pass.length > 0) {
          if (_pass.length >= 6) {
            firebase
              .auth()
              .fetchSignInMethodsForEmail(_email)
              .then((e) => {
                if (e.length <= 0) {
                  setShowLoad(true);
                  firebase
                    .auth()
                    .createUserWithEmailAndPassword(_email.trim(), _pass)
                    .then((e) => {
                      e.user
                        .sendEmailVerification()
                        .then((s) => {
                          setShowLoad(false);
                          firebase
                            .database()
                            .ref("users")
                            .child(e.user.uid)
                            .set({
                              fname: _fname.toLowerCase(),
                              lname: _lname.toLowerCase(),
                              userId: e.user.uid,
                              userEmail: e.user.email,
                              progress: 0,
                              subscription: false,
                            })
                            .then((s) => {
                              Alert.alert("پاسوردێ خو ژبیر نەکە", _pass, [
                                { text: "باشە" },
                              ]);
                            })
                            .finally((e) => {
                              firebase.database().ref("users").off();
                            });
                        })
                        .catch((e) => {
                          alert(e);
                          setShowLoad(false);
                        });
                    })
                    .catch((e) => {
                      alert(e);
                      setShowLoad(false);
                    });
                } else {
                  setShowLoad(false);
                  setMsg("ئەڤ ئیمێلە یێ بکارهاتی");
                  setVisibile(true);
                }
              });
          } else {
            setMsg("دڤێت پاسورد ژ 6 پیتا کێمتر نەبیت");
            setVisibile(true);
          }
        } else {
          setMsg("پاسوردی بدانە");
          setVisibile(true);
        }
      } else {
        setMsg("ئیمێلی  بدانە");
        setVisibile(true);
      }
    } else {
      setMsg("ناڤێ خو یێ دوماهێ بدانە");
      setVisibile(true);
    }
  } else {
    setMsg("ناڤێ خو یێ دەستپێکێ بدانە");
    setVisibile(true);
  }
}

export function SignIn(emails, passwords, setVisible, setMsg, setShowLoad) {
  setVisible(false);
  if (emails.length > 0) {
    if (passwords.length > 0) {
      if (validateEmail(emails)) {
        firebase
          .auth()
          .fetchSignInMethodsForEmail(emails.trim())
          .then((e) => {
            if (e.length != 0) {
              setShowLoad(true);
              firebase
                .auth()
                .signInWithEmailAndPassword(emails.trim(), passwords)
                .then((e) => {
                  setVisible(false);
                  setShowLoad(false);
                })
                .catch((e) => {
                  setShowLoad(false);
                  setMsg("پاسورد یێ خەلەتە");
                  setVisible(true);
                  return;
                });
            } else {
              setShowLoad(false);
              setMsg("no email");
              setVisible(true);
              return;
            }
          });
      } else {
        setMsg("شیوازێ ئیمێلی نە یێ دروستە");
        setVisible(true);
        return;
      }
    } else {
      setMsg("پاسوردی بدانە");
      setVisible(true);
      return;
    }
  } else {
    setMsg("ئیمێلی  بدانە");
    setVisible(true);
    return;
  }
}
