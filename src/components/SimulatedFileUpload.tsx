import { useRef, useState, type ChangeEvent } from 'react';
import { Button, ProgressBar, Text } from '@fluentui/react-components';
import { AttachRegular } from '@fluentui/react-icons';

export function SimulatedFileUpload({ onFile }: { onFile: (file: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('Los archivos permanecen en esta sesión de navegador.');
  const [progress, setProgress] = useState<number | null>(null);

  function processFile(file: File | undefined) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setMessage('El archivo supera el límite de demostración de 10 MB.');
      return;
    }
    setProgress(0);
    setMessage(`Preparando ${file.name}…`);
    window.setTimeout(() => {
      setProgress(100);
      onFile(file);
      setMessage(`${file.name} · ${(file.size / 1024).toFixed(0)} KB · agregado a la sesión.`);
    }, 350);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    processFile(event.target.files?.[0]);
    event.target.value = '';
  }

  return (
    <div className="file-upload" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); processFile(event.dataTransfer.files[0]); }}>
      <input ref={inputRef} className="visually-hidden" type="file" aria-label="Seleccionar archivo para adjuntar" onChange={handleChange} />
      <Button icon={<AttachRegular />} appearance="secondary" onClick={() => inputRef.current?.click()}>Adjuntar archivo (simulado)</Button>
      {progress !== null && <ProgressBar value={progress / 100} thickness="medium" />}
      <Text className="muted-copy">{message}</Text>
      <Text className="muted-copy">También puedes arrastrar un archivo aquí. No se carga a ningún servicio.</Text>
    </div>
  );
}
