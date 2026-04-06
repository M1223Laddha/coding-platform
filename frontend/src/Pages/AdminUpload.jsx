// import React from "react";
// import { useParams } from "react-router";
// import { useState } from "react";
// import axios from "axios";
// import { useForm } from "react-hook-form";
// import axiosClient from "../utils/axiosClient";

// const AdminUpload = () => {
//   const { problemId } = useParams();

//   const [uploading, setuploading] = useState(false);
//   const [uploadProgress, setuploadProgress] = useState(0);
//   const [uploadedVideo, setuploadedVideo] = useState(null);

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//     reset,
//     setError,
//     clearErrors,
//   } = useForm();

//   const selectedFile = watch('videoFile')?.[0];

//   const onSubmit = async (data) => {
//     const file = data.videoFile[0];

//     setuploading(true);
//     setuploadProgress(0);
//     clearErrors();

//     try {
//       // Get upload signature from backend

//       const signatureResponse = await axiosClient.get(`/video/create/:${problemId}`);

//       const {signature , timestamp , public_id , api_key , upload_url} = signatureResponse.data;

//       // Create FormData for cloudinary upload

//       const formData = new FormData();

//       formData.append('file',file);
//       formData.append('signature',signature);
//       formData.append('timestamp',timestamp);
//       formData.append('public_id',public_id);
//       formData.append('api_key',api_key);

//       const uploadResponse = await axios.post(upload_url,formData,{
//         headers : {
//             'Content-Type' : 'multipart/form-data',
//         },
//         onUploadProgress : (progressEvent) => {
//             const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
//             setuploadProgress(progress);
//         }
//       })

//       const cloudinaryResult = uploadResponse.data;

//       // Save video metadata to backend

//       const metadataResponse = await axiosClient.post('/video/save',{
//         problemId : problemId,
//         cloudinaryPublicId : cloudinaryResult.public_id,
//         secureUrl : cloudinaryResult.secureUrl,
//         duration : cloudinaryResult.duration
//       });

//       setuploadedVideo(metadataResponse.data.videoSolution);
//       reset();

//     } catch (error) {

//         console.error('Upload error : ',error);
//         setError('root',{
//             type:'manul',
//             message:error.response?.data?.message || 'Upload failed. Please try again'
//         });
//     } finally {
//         setuploading(false);
//         setuploadProgress(0);
//     }
//   };

//   const formatFileSize = (bytes) => {

//     if(bytes === 0) {
//         return '0 Bytes';
//     }

//     const k = 1024;
//     const sizes = ['Bytes','KB','MB','GB'];
//     const i = Math.floor(Math.log(bytes)/Math.LN10log(k));
//     return parseFloat((bytes/Math.pow(k,i)).toFixed(2)) + ' ' + sizes[i];
//   }

//   const formatDuration = (seconds) => {
//     const mins = Math.floor(seconds/60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2,'0')}`;
//   }

//   return (
//     <div>

//     </div>
//   )
// };

// export default AdminUpload;

import React from "react";
import { useParams } from "react-router";
import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";

const AdminUpload = () => {
  const { problemId } = useParams();

  const [uploading, setuploading] = useState(false);
  const [uploadProgress, setuploadProgress] = useState(0);
  const [uploadedVideo, setuploadedVideo] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    setError,
    clearErrors,
  } = useForm();

  const selectedFile = watch("videoFile")?.[0];

  const onSubmit = async (data) => {
    const file = data.videoFile[0];

    setuploading(true);
    setuploadProgress(0);
    clearErrors();

    try {
      // Get upload signature from backend
      const signatureResponse = await axiosClient.get(
        `/video/create/${problemId}`
      );

      const { signature, timestamp, public_id, api_key, upload_url } =
        signatureResponse.data;

      // Create FormData for Cloudinary upload
      const formData = new FormData();
      formData.append("file", file);
      formData.append("signature", signature);
      formData.append("timestamp", timestamp);
      formData.append("public_id", public_id);
      formData.append("api_key", api_key);

      const uploadResponse = await axios.post(upload_url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setuploadProgress(progress);
        },
      });

      const cloudinaryResult = uploadResponse.data;

      // Save video metadata to backend
      const metadataResponse = await axiosClient.post("/video/save", {
        problemId: problemId,
        cloudinaryPublicId: cloudinaryResult.public_id,
        secureUrl: cloudinaryResult.secure_url,
        duration: cloudinaryResult.duration,
      });

      setuploadedVideo(metadataResponse.data.videoSolution);
      reset();
    } catch (error) {
      console.error("Upload error : ", error);
      setError("root", {
        type: "manual",
        message:
          error.response?.data?.message || "Upload failed. Please try again",
      });
    } finally {
      setuploading(false);
      setuploadProgress(0);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-8 w-full max-w-lg backdrop-blur-sm">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">
          Upload Video Solution
        </h1>

        {errors.root && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4">
            {errors.root.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <label className="text-white font-semibold">
            Select Video File:
            <input
              type="file"
              accept="video/*"
              {...register("videoFile", {
                required: "Please select a video file",
              })}
              className="mt-2 w-full p-2 rounded-lg bg-slate-700 border border-purple-500/30 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.videoFile && (
              <p className="text-red-400 text-sm mt-1">
                {errors.videoFile.message}
              </p>
            )}
          </label>

          {selectedFile && (
            <div className="bg-slate-700/30 border border-purple-500/30 rounded-lg p-3 text-white">
              <p>
                <strong>File:</strong> {selectedFile.name}
              </p>
              <p>
                <strong>Size:</strong> {formatFileSize(selectedFile.size)}
              </p>
            </div>
          )}

          {uploading && (
            <div className="w-full bg-purple-700/20 rounded-lg h-4 mt-2 overflow-hidden">
              <div
                className="bg-purple-500 h-4 rounded-lg transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
              <p className="text-white text-sm mt-1">
                {uploadProgress}% Uploading...
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={uploading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? "Uploading..." : "Upload Video"}
          </button>
        </form>

        {uploadedVideo && (
          <div className="mt-6 bg-slate-700/30 border border-purple-500/30 rounded-lg p-4 text-white">
            <h2 className="font-semibold text-lg mb-2">Uploaded Video:</h2>
            <p>
              <strong>Duration:</strong>{" "}
              {formatDuration(uploadedVideo.duration)}
            </p>
            <p>
              <strong>Uploaded At:</strong>{" "}
              {new Date(uploadedVideo.uploadedAt).toLocaleString()}
            </p>
            <video
              src={uploadedVideo.secureUrl}
              controls
              className="w-full mt-2 rounded-lg border border-purple-500/30"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUpload;
