import {useEffect, useState} from 'react';
import {formatDate, parseDate} from './dates.js';

export default function DateField({id, value, onChange}) {
  const [text, setText] = useState(formatDate(value));

  useEffect(() => {
    setText(formatDate(value));
  }, [value]);

  return (
    <input
      id={id}
      className="date-field"
      value={text}
      inputMode="numeric"
      placeholder="dd/mm/yyyy"
      onChange={(event) => {
        setText(event.target.value);
        const iso = parseDate(event.target.value);
        if (iso) onChange(iso);
      }}
      onBlur={() => {
        const iso = parseDate(text);
        if (iso) onChange(iso);
        else setText(formatDate(value));
      }}
    />
  );
}
