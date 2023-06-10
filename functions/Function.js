import { firebase } from "../Firebase";
import { validateEmail } from "./Validation";
import { Alert } from "react-native";
import * as Speech from "expo-speech";
import { Audio } from "expo-av";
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
  } else {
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
  // Replace symbols and dots with an empty string
  const cleanedText = text.replace(/[.\s!?]/g, "");

  return cleanedText.toLowerCase();
}
export function Check(
  answer,
  choosing,
  randomNum,
  CTX,
  setProgress,
  setTakenNumber,
  setIsTaken,
  isTaken,
  takenNumber
) {
  let answers = answer;
  for (i = 0; i < choosing[randomNum].answer.length; i++) {
    if (CTX.id == answers[i].id) {
      if (answers[i].iscorrect == true) {
        playSoundCorrect();
        setProgress((c) => c + 1 / (choosing.length * 2));
        CTX.setIds("");
        setTakenNumber((c) => [...c, choosing[randomNum].id]);
        setIsTaken(!isTaken);
        Alert.alert("well Done", "correct", [
          {
            text: "ok",
            onPress: () => {},
          },
        ]);
      } else {
        playSoundWrong();
        alert("xalata");
        setIsTaken(!isTaken);
        CTX.setIds("");
      }
    }
  }
}
export function randomChoose(
  choosing,
  takenNumber,
  setIsTaken,
  goback,
  setRandomNum,
  setAnswer,
  isTaken,
  setisWriting,
  setTakenNumber,
  isWriting
) {
  const i = Math.trunc(Math.random() * choosing.length);
  if (takenNumber.length === choosing.length && !isWriting) {
    setisWriting(true);
    setTakenNumber([]);
  } else {
    if (takenNumber.length === choosing.length) {
      playFinalSound();
      Alert.alert("finshed", "", [{ text: "ok", onPress: () => goback }]);
    } else {
      if (!takenNumber.includes(choosing[i].id)) {
        setRandomNum(i);
        setAnswer(shuffleArray(solveData(choosing[i].answer)));
      } else {
        // console.warn("c");
        setIsTaken(!isTaken);
        return;
      }
    }
  }
}
export const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[randomIndex]] = [newArray[randomIndex], newArray[i]];
  }
  // alert(JSON.stringify(newArray));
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
