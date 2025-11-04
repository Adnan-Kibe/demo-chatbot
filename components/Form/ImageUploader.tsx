'use client'
import React, { useEffect, useState } from 'react'
import { Progress } from '../ui/progress'

type FileWithPreview = {
  file: File
  preview: string
  progress: number
}

const ImageUploader = () => {
  const [files, setFiles] = useState<FileWithPreview[]>([])

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (!selectedFiles || selectedFiles.length === 0) return

    const newFiles: FileWithPreview[] = Array.from(selectedFiles).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      progress: 0,
    }))

    setFiles((prev) => [...prev, ...newFiles])
  }

  const handleDelete = () => {}

  // 👇 Just to show visual progress after selection (no upload)
  useEffect(() => {
    if (files.length === 0) return

    const interval = setInterval(() => {
      setFiles((prev) =>
        prev.map((f) =>
          f.progress < 100
            ? { ...f, progress: f.progress + 2 }
            : f
        )
      )
    }, 300)

    return () => clearInterval(interval)
  }, [files])

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <label
        htmlFor="image-upload"
        className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Select Images
      </label>

      <input
        id="image-upload"
        name="image"
        type="file"
        onChange={handleFile}
        multiple
        hidden
      />

      {/* Image Previews with Progress Bars */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl mt-4">
        {files.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-gray-50 p-3 rounded-lg shadow-sm"
          >
            <img
              src={item.preview}
              alt={item.file.name}
              className="w-full h-40 object-cover rounded-md"
            />
            <p className="text-sm mt-2">{item.file.name}</p>
            <Progress value={item.progress} className="h-2 bg-gray-200 [&>div]:bg-amber-600" />
            <p className="text-xs text-gray-600 mt-1">{item.progress}%</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ImageUploader
