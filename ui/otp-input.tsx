import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  TextInput,
  TextInputKeyPressEvent,
  View,
} from "react-native";

interface OtpInputProps {
  length?: number;
  onOtpSubmit: (otp: string) => void;
  onCodeChanged?: (otp: string) => void;
}

const OtpInput: React.FC<OtpInputProps> = ({
  length = 4,
  onOtpSubmit,
  onCodeChanged,
}) => {
  // 1. We keep State for the UI (rendering)
  const [code, setCode] = useState<string[]>(new Array(length).fill(""));

  // 2. We keep a Ref for the LOGIC (instant updates) to fix the bug
  const codeRef = useRef<string[]>(new Array(length).fill(""));

  const inputs = useRef<Array<TextInput | null>>([]);

  // Sync ref with state on mount (just in case)
  useEffect(() => {
    codeRef.current = new Array(length).fill("");
  }, [length]);

  const focusNext = (index: number, value: string) => {
    if (index < length - 1 && value) {
      inputs.current[index + 1]?.focus();
    }
    // Dismiss keyboard if it's the last box
    if (index === length - 1 && value) {
      Keyboard.dismiss();
    }
  };

  const focusPrevious = (key: string, index: number) => {
    if (key === "Backspace" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleChangeText = (text: string, index: number) => {
    // 3. Always update the Ref logic first (Synchronous)
    const newCode = [...codeRef.current];

    // Handle Paste / Autofill
    if (text.length > 1) {
      const pastedCode = text.split("");
      for (let i = 0; i < length; i++) {
        if (pastedCode[i]) {
          newCode[i] = pastedCode[i];
        }
      }

      // Update Ref and State
      codeRef.current = newCode;
      setCode(newCode);

      const fullString = newCode.join("").substring(0, length);
      if (onCodeChanged) onCodeChanged(fullString);
      onOtpSubmit(fullString);
      Keyboard.dismiss();
      return;
    }

    // Handle Normal Typing
    newCode[index] = text;

    // Update Ref and State
    codeRef.current = newCode;
    setCode(newCode);

    const currentString = newCode.join("");
    if (onCodeChanged) onCodeChanged(currentString);

    // 4. Check length using the REF data (which is guaranteed to be up to date)
    if (currentString.length === length) {
      onOtpSubmit(currentString);
    }

    if (text) {
      focusNext(index, text);
    }
  };

  const handleKeyPress = (e: TextInputKeyPressEvent, index: number) => {
    focusPrevious(e.nativeEvent.key, index);
  };

  return (
    <View style={styles.container}>
      {code.map((digit, index) => (
        <TextInput
          key={index}
          style={[styles.box, { borderColor: digit ? "#1FA747" : "#E5E5E5" }]}
          keyboardType="number-pad"
          maxLength={index === 0 ? length : 1}
          onChangeText={(text) => handleChangeText(text, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          value={digit}
          ref={(ref) => {
            inputs.current[index] = ref;
          }}
          selectTextOnFocus={true}
          returnKeyType="done"
          textContentType="oneTimeCode"
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    marginVertical: 20,
  },
  box: {
    width: 45,
    height: 50,
    borderWidth: 1.5,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
    color: "#181818",
    backgroundColor: "#fff",
  },
});

export default OtpInput;
