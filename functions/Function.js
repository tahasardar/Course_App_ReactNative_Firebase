import { firebase } from "../Firebase";
import { validateEmail } from "./Validation";
import { Alert } from "react-native";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
const LearnTypes = ["MchooseWithImg", "MchooseWithOutImg", "Typing"];
export function solveData(item) {
  const datas = Object.keys(item).map((key, index) => ({
    id: key,
    ...item[key],
  }));
  return datas;
}
export function handSelect(id, text, CTX) {
  if (CTX.id === id) {
    CTX.setIds("");
    Speech.stop();
  } else {
    if (CTX.id !== "") {
      Speech.stop();
    }
    CTX.setIds(id);
    Speech.getAvailableVoicesAsync().then;
    Speech.isSpeakingAsync()
      .then((e) => {
        Speech.speak(text);
      })
      .catch((e) => {
        Speech.stop();
      });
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

export function removeSymbolsAndDots(text) {
  return (cleanedText = text.replace(/[.\s!?]/g, "").toLowerCase());
}

export function Check(
  answer,
  choosing,
  randomNum,
  CTX,
  setTakenNumber,
  setisCheck,
  setIscorrect
) {
  for (i = 0; i < choosing[randomNum].answer.length; i++) {
    if (CTX.id == answer[i].id) {
      if (answer[i].iscorrect) {
        setisCheck(true);
        setIscorrect(true);
        playSoundCorrect();
        setTakenNumber((c) => [...c, choosing[randomNum].id]);
      } else {
        playSoundWrong();
        setisCheck(true);
        setIscorrect(false);
      }
    }
  }
}

export function SubmitWriting(
  e,
  choosing,
  randomNum,
  answer,
  setTakenNumber,
  setisCheck,
  setIscorrect
) {
  for (i = 0; i < choosing[randomNum].answer.length; i++) {
    if (answer[i].iscorrect) {
      if (answer[i].an.toLowerCase() === removeSymbolsAndDots(e)) {
        playSoundCorrect();
        setIscorrect(true);
        setisCheck(true);
        setTakenNumber((c) => [...c, choosing[randomNum].id]);
      } else {
        playSoundWrong();
        setisCheck(true);
        setIscorrect(false);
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
  setLearnType,
  iscorrect,
  setProgress,
  choosing,
  takenNumber
) {
  setIsTaken(!isTaken);
  const rand_index = Math.trunc(Math.random() * LearnTypes.length);
  if (isGet) {
    CTX.setIds("");
    setTranslation("");
    setisCheck(false);
    if (takenNumber.length !== choosing.length) {
      setLearnType(LearnTypes[rand_index]);
    }
    if (iscorrect) {
      setProgress((c) => c + 1 / choosing.length);
    }
  } else {
    setIsTaken(!isTaken);
    return;
  }
}
export function randomChoose(
  choosing,
  takenNumber,
  setIsTaken,
  nav,
  setRandomNum,
  setAnswer,
  isTaken,
  setIsGet,
  setCorrectAnswer
) {
  if (takenNumber.length === choosing.length) {
    setTimeout(() => {
      playFinalSound();
      nav.replace("Size");
    }, 550);
  } else {
    const i = Math.trunc(Math.random() * choosing.length);
    if (!takenNumber.includes(choosing[i].id)) {
      setRandomNum(i);
      setAnswer(shuffleArray(solveData(choosing[i].answer)));
      for (j = 0; j < choosing[i].answer.length; j++) {
        if (choosing[i].answer[j].iscorrect) {
          setCorrectAnswer(choosing[i].answer[j].an);
        }
      }
      setIsGet(true);
    } else {
      setIsTaken(!isTaken);
      return;
    }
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
  setShowLoad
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
