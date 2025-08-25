import { useRef, useState } from "react";
import BasicTable from "../components/BasicTable";
import "../CSS Files/AudioRecorder.css"; 

const AudioRecorder = () => {
  const [recordedUrl, setRecordedUrl] = useState<string[]>([]);
  const mediaStream = useRef <MediaStream | null> (null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStream.current = stream;
      mediaRecorder.current = new MediaRecorder(stream);
      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.current.push(e.data);
        }
      };
      mediaRecorder.current.onstop = () => {
        const recordedBlob = new Blob(chunks.current, { type: "audio/webm" });
        const url = URL.createObjectURL(recordedBlob);
        setRecordedUrl((pre) => [...pre, url]);
        chunks.current = [];
      };
      mediaRecorder.current.start();
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
    }
    if (mediaStream.current) {
      mediaStream.current.getTracks().forEach((track) => {
        track.stop();
      });
    }
    console.log(recordedUrl);
  };

  return (
    <div>
      <div className="button-container">
        <button onClick={startRecording} className="custom-btn start-btn">
          🎤 Start Recording
        </button>

        <button onClick={stopRecording} className="custom-btn stop-btn">
          ⏹ Stop Recording
        </button>
      </div>

      <BasicTable rows={recordedUrl} />
    </div>
  );
};

export default AudioRecorder;
