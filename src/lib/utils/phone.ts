// 숫자만 추출
export function onlyNumbers(value: string) {
  return value.replace(/\D/g, '');
}

// 전화번호 표시 형식
export function formatPhoneNumber(value: string) {
  const numbers = onlyNumbers(value);

  if (numbers.length < 4) {
    return numbers;
  }

  if (numbers.length < 8) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
  }

  return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
}
