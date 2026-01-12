function accum(s) {
  let arr = s.toUpperCase().split("").join("-").split("")
  let count = 0
  for (let i = 0; i < arr.length; i += 2) {
    arr[i] += arr[i].toLowerCase().repeat(count)
    count += 1
  }
  return arr.join("")
}