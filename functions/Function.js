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
const LearnverbType = ["MchooseWithOutImg", "Typing", "Listening"];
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
  const a1Data = solveData(lessons[index]);
  const a1length = a1Data.length;
  const ids = [];
  for (let i = 0; i < a1length; i++) {
    const itemindex = a1Data[i].id;
    ids.push(a1Data[i][a1Data[i].id]);
    const newData = solveData(lessons[index][itemindex]);
    if (userData[index] !== undefined) {
      const userdatasolved = solveData(userData[index][itemindex]);
      if (userdatasolved !== undefined) {
        for (let t = 0; t < userdatasolved.length; t++) {
          if (userdatasolved[t].isComplete !== undefined) {
            res = 0;
            if (userdatasolved[t].isComplete) {
              res++;
              res = res / newData.length;
              j = j + res;
            }
          }
        }
      }
    }
  }
  return j / a1length;
}
export function CheckValue(index, les, userData, child) {
  let i = 0;

  if (userData[index] !== undefined) {
    if (
      userData[index][child] !== undefined &&
      userData[index][child][les] !== undefined
    ) {
      i = userData[index][child][les].value;
    }
  }

  return i;
}

export function ChangeColor(index, les, userData, child) {
  let i = "indigo";
  if (index) {
    if (userData[index] !== undefined) {
      if (
        userData[index][child] !== undefined &&
        userData[index][child][les] !== undefined
      ) {
        if (userData[index][child][les].value > 4) {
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
  const removedDotsAndSpaces = str.replace(/[.\s?؟!]/g, "");
  return removedDotsAndSpaces.toLowerCase();
}
export function Check(
  answer,
  choosing,
  randomNum,
  CTX,
  setisCheck,
  setIscorrect,
  setProgress,
  setTakenNumber
) {
  for (i = 0; i < answer.length; i++) {
    if (CTX.id === answer[i].id) {
      if (choosing[randomNum].questionType === "en") {
        if (answer[i].en === choosing[randomNum].question) {
          setisCheck(true);
          setIscorrect(true);
          setTakenNumber((c) => [...c, choosing[randomNum].id]);
          setProgress((c) => c + 1 / choosing.length);
          playSoundCorrect();
        } else {
          playSoundWrong();
          setisCheck(true);
          setIscorrect(false);
        }
      } else {
        if (answer[i].ku === choosing[randomNum].question) {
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
      break;
    }
  }
}
export function SubmitWriting(
  e,
  choosing,
  randomNum,
  setisCheck,
  setIscorrect,
  correctAnswer,
  setProgress,
  LearningType,
  answer,
  setTakenNumber
) {
  if (e) {
    if (LearningType === "Listening") {
      if (
        removedDotsAndSpaces(e) ===
        removedDotsAndSpaces(choosing[randomNum].question)
      ) {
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
      const hasAlternative = answer.some((item) =>
        item.hasOwnProperty("alternative")
      );

      if (hasAlternative) {
        const filter = answer.filter((e) => e.alternative);
        const newdata = solveData(filter);
        const alternative = newdata.find((e) => "alternative" in e);
        const finalAlternative = solveData(alternative.alternative);
        if (
          finalAlternative.some(
            (item) =>
              removedDotsAndSpaces(item.value) === removedDotsAndSpaces(e)
          )
        ) {
          playSoundCorrect();
          setProgress((c) => c + 1 / choosing.length);
          setTakenNumber((c) => [...c, choosing[randomNum].id]);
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
        if (removedDotsAndSpaces(correctAnswer) === removedDotsAndSpaces(e)) {
          playSoundCorrect();
          setProgress((c) => c + 1 / choosing.length);
          setTakenNumber((c) => [...c, choosing[randomNum].id]);
          setIscorrect(true);
          setisCheck(true);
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
export function setChoose(array, levelID, question) {
  let NewArray = [...array];
  NewArray = NewArray.filter(
    (e) => removedDotsAndSpaces(e.levelID) === removedDotsAndSpaces(levelID)
  );
  return getLimitedChoose(NewArray, question);
}
export function getLimitedChoose(array, question) {
  let shuffled = [...array];
  let NewArray = shuffleArray(array);
  let trimmedQuestion = removedDotsAndSpaces(question);
  shuffled = shuffled.filter(
    (element) =>
      removedDotsAndSpaces(element.en) === trimmedQuestion ||
      removedDotsAndSpaces(element.ku) === trimmedQuestion
  );

  NewArray = NewArray.slice(0, 4);
  if (!NewArray.includes(...shuffled)) {
    NewArray.shift();
    NewArray.splice(0, 0, ...shuffled);
  }

  NewArray.sort(() => Math.random() - 0.5);

  return NewArray;
}
export function setProgressIsFinshed(
  level,
  index,
  Id,
  isSetProgress,
  setIsSetProgress,
  child
) {
  firebase
    .database()
    .ref("users")
    .child(firebase.auth().currentUser.uid)
    .child("progress")
    .child(level)
    .child(index)
    .child(child)
    .child(Id)
    .once("value")
    .then((e) => {
      if (e.exists()) {
        if (e.val().value !== 5) {
          if (e.val().value + 1 == 5) {
            firebase
              .database()
              .ref("users")
              .child(firebase.auth().currentUser.uid)
              .child("progress")
              .child(level)
              .child(index)
              .child(child)
              .child(Id)
              .update({
                isComplete: true,
                value: e.val().value + 1,
              })
              .then((e) => {
                setIsSetProgress(!isSetProgress);
              })
              .finally(() => {
                firebase.database().ref("user").off();
              });
          } else {
            firebase
              .database()
              .ref("users")
              .child(firebase.auth().currentUser.uid)
              .child("progress")
              .child(level)
              .child(index)
              .child(child)
              .child(Id)
              .update({
                value: e.val().value + 1,
                isComplete: false,
              })
              .then((e) => {
                setIsSetProgress(!isSetProgress);
              })
              .finally(() => {
                firebase.database().ref("user").off();
              });
          }
        }
      } else {
        firebase
          .database()
          .ref("users")
          .child(firebase.auth().currentUser.uid)
          .child("progress")
          .child(level)
          .child(index)
          .child(child)
          .child(Id)
          .update({
            value: 1,
          })
          .then((e) => {
            setIsSetProgress(!isSetProgress);
          })
          .finally(() => {
            firebase.database().ref("user").off();
          });
      }
    })
    .finally(() => {
      firebase.database().ref("user").off();
    });
}
export function OnShowModal(
  setIsTaken,
  isTaken,
  CTX,
  setTranslation,
  setisCheck,
  takenNumber,
  choosing,
  nav,
  level,
  index,
  id,
  isSetProgress,
  serIsprogress,
  setIsGet,
  animateContent2,
  child
) {
  if (takenNumber.length === choosing.length) {
    playFinalSound();
    nav.goBack();
    setProgressIsFinshed(level, index, id, isSetProgress, serIsprogress, child);
  } else {
    animateContent2();
    setisCheck(false);
    setTranslation("");
    CTX.setIds("");
    setIsGet(false);
    setTimeout(() => {
      setIsTaken(!isTaken);
    }, 500);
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
  setAnswer,
  words
) {
  const i = Math.floor(Math.random() * choosing.length);
  if (!takenNumber.includes(choosing[i].id)) {
    setAnswer(setChoose(words, choosing[i].levelID, choosing[i].question));
    const indexes = Math.trunc(Math.random() * LearnTypes.length);
    if (answer.length === 0) {
      setIsTaken(!isTaken);
      return;
    } else {
      setIsGet(true);
    }

    if (choosing[i].questionType === "en") {
      const a = words.filter(
        (e) =>
          removedDotsAndSpaces(e.en) ===
            removedDotsAndSpaces(choosing[i].question) &&
          removedDotsAndSpaces(e.levelID) ===
            removedDotsAndSpaces(choosing[i].levelID)
      );
      if (a.length > 0) {
        if (LearnTypes[indexes] === "Listening") {
          setCorrectAnswer(a[0].en);
          setRandomNum(i);
          setLearnType(LearnTypes[indexes]);
          setIsGet(true);
          Speak(choosing[i].question);
        } else {
          setCorrectAnswer(a[0].ku);
          setRandomNum(i);
          setLearnType(LearnTypes[indexes]);
          setIsGet(true);
          Speak(choosing[i].question);
        }
      }
    } else {
      if (LearnTypes[indexes] === "Listening") {
        setIsTaken(!isTaken);
        return;
      } else {
        const b = words.filter(
          (e) =>
            removedDotsAndSpaces(e.ku) ===
              removedDotsAndSpaces(choosing[i].question) &&
            removedDotsAndSpaces(e.levelID) ===
              removedDotsAndSpaces(choosing[i].levelID)
        );
        if (b.length > 0) {
          setCorrectAnswer(b[0].en);
          setRandomNum(i);
          setLearnType(LearnTypes[indexes]);
          setIsGet(true);
        }
      }
    }
  } else {
    setIsTaken(!isTaken);
    return;
  }
}
export function randomVerbs(
  choosing,
  takenNumber,
  setIsTaken,
  setRandomNum,
  isTaken,
  setIsGet,
  setCorrectAnswer,
  answer,
  setLearnType,
  setAnswer,
  words
) {
  const i = Math.floor(Math.random() * choosing.length);
  if (!takenNumber.includes(choosing[i].id)) {
    setAnswer(setChoose(words, choosing[i].levelID, choosing[i].question));
    const indexes = Math.trunc(Math.random() * LearnverbType.length);
    if (answer.length === 0) {
      setIsTaken(!isTaken);
      return;
    } else {
      setIsGet(true);
    }

    if (choosing[i].questionType === "en") {
      const a = words.filter(
        (e) =>
          removedDotsAndSpaces(e.en) ===
            removedDotsAndSpaces(choosing[i].question) &&
          removedDotsAndSpaces(e.levelID) ===
            removedDotsAndSpaces(choosing[i].levelID)
      );
      if (a.length > 0) {
        if (LearnverbType[indexes] === "Listening") {
          setCorrectAnswer(a[0].en);
          setRandomNum(i);
          setLearnType(LearnverbType[indexes]);
          setIsGet(true);
          Speak(choosing[i].question);
        } else {
          setCorrectAnswer(a[0].ku);
          setRandomNum(i);
          setLearnType(LearnverbType[indexes]);
          setIsGet(true);
          Speak(choosing[i].question);
        }
      }
    } else {
      if (LearnverbType[indexes] === "Listening") {
        setIsTaken(!isTaken);
        return;
      } else {
        const b = words.filter(
          (e) =>
            removedDotsAndSpaces(e.ku) ===
              removedDotsAndSpaces(choosing[i].question) &&
            removedDotsAndSpaces(e.levelID) ===
              removedDotsAndSpaces(choosing[i].levelID)
        );
        if (b.length > 0) {
          setCorrectAnswer(b[0].en);
          setRandomNum(i);
          setLearnType(LearnverbType[indexes]);
          setIsGet(true);
        }
      }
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
