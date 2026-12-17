/** Stream MySQL INSERT rows from a dump string. */

export function* iterateInsertRows(sqlText, tableName) {
  const needle = `INSERT INTO \`${tableName}\``
  let from = 0
  while (from < sqlText.length) {
    const start = sqlText.indexOf(needle, from)
    if (start < 0) return
    const valuesAt = sqlText.indexOf('VALUES', start)
    if (valuesAt < 0) return
    let i = valuesAt + 6
    while (i < sqlText.length) {
      while (i < sqlText.length && sqlText[i] !== '(' && sqlText[i] !== ';') i += 1
      if (i >= sqlText.length || sqlText[i] === ';') {
        from = i + 1
        break
      }
      const [row, next] = readRow(sqlText, i + 1)
      yield row
      i = next
    }
  }
}

function readRow(text, start) {
  const row = []
  let i = start
  while (i < text.length) {
    while (/\s/.test(text[i])) i += 1
    if (text[i] === ')') {
      i += 1
      while (/\s/.test(text[i])) i += 1
      if (text[i] === ',') i += 1
      return [row, i]
    }
    if (text[i] === ',') {
      i += 1
      continue
    }
    const [value, next] = readValue(text, i)
    row.push(value)
    i = next
  }
  return [row, i]
}

function readValue(text, i) {
  if (text.startsWith('NULL', i) && /[\s,)]/.test(text[i + 4] || ' ')) {
    return [null, i + 4]
  }
  if (text[i] === "'") {
    let out = ''
    i += 1
    while (i < text.length) {
      const ch = text[i]
      if (ch === '\\') {
        const next = text[i + 1]
        const map = { n: '\n', r: '\r', t: '\t', '0': '\0' }
        out += map[next] ?? next
        i += 2
        continue
      }
      if (ch === "'" && text[i + 1] === "'") {
        out += "'"
        i += 2
        continue
      }
      if (ch === "'") return [out, i + 1]
      out += ch
      i += 1
    }
    return [out, i]
  }
  let j = i
  while (j < text.length && text[j] !== ',' && text[j] !== ')') j += 1
  const raw = text.slice(i, j).trim()
  if (raw === '') return [null, j]
  if (/^-?\d+(\.\d+)?$/.test(raw)) return [Number(raw), j]
  return [raw, j]
}
