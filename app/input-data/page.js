'use client';

import { useState } from 'react';
import styles from './page.module.css';
import Link from 'next/link';

export default function InputData() {
  const [formData, setFormData] = useState({
    nama: '',
    alamat: '',
    tempatLahir: '',
    tanggalLahir: '',
    file: null
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Hapus error untuk field yang sedang diubah
    if (errors[name]) {
      setErrors(prevState => ({
        ...prevState,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validasi tipe file
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(file.type)) {
        setErrors(prevState => ({
          ...prevState,
          file: 'Tipe file tidak diizinkan. Gunakan JPG, PNG, GIF, atau PDF'
        }));
        return;
      }

      if (file.size > maxSize) {
        setErrors(prevState => ({
          ...prevState,
          file: 'Ukuran file terlalu besar. Maksimal 5MB'
        }));
        return;
      }

      setFormData(prevState => ({
        ...prevState,
        file: file
      }));

      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(2),
        type: file.type
      });

      if (errors.file) {
        setErrors(prevState => ({
          ...prevState,
          file: ''
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validasi nama
    if (!formData.nama.trim()) {
      newErrors.nama = 'Nama harus diisi';
    } else if (formData.nama.trim().length < 3) {
      newErrors.nama = 'Nama minimal 3 karakter';
    }

    // Validasi alamat
    if (!formData.alamat.trim()) {
      newErrors.alamat = 'Alamat harus diisi';
    } else if (formData.alamat.trim().length < 5) {
      newErrors.alamat = 'Alamat minimal 5 karakter';
    }

    // Validasi tempat lahir
    if (!formData.tempatLahir.trim()) {
      newErrors.tempatLahir = 'Tempat lahir harus diisi';
    } else if (formData.tempatLahir.trim().length < 2) {
      newErrors.tempatLahir = 'Tempat lahir minimal 2 karakter';
    }

    // Validasi tanggal lahir
    if (!formData.tanggalLahir) {
      newErrors.tanggalLahir = 'Tanggal lahir harus diisi';
    } else {
      const tanggalLahir = new Date(formData.tanggalLahir);
      const hari = new Date();
      const umur = hari.getFullYear() - tanggalLahir.getFullYear();
      const bulan = hari.getMonth() - tanggalLahir.getMonth();
      
      // Cek tanggal di masa depan
      if (tanggalLahir > hari) {
        newErrors.tanggalLahir = 'Tanggal lahir tidak boleh di masa depan';
      }
      // Cek umur minimal 5 tahun
      else if (umur < 5 || (umur === 5 && bulan < 0)) {
        newErrors.tanggalLahir = 'Umur minimal 5 tahun';
      }
      // Cek umur maksimal 120 tahun
      else if (umur > 120) {
        newErrors.tanggalLahir = 'Tanggal lahir tidak valid (umur terlalu tua)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi form
    if (!validateForm()) {
      return;
    }

    setSubmittedData(formData);
    setShowSuccess(true);

    // Reset form
    setFormData({
      nama: '',
      alamat: '',
      tempatLahir: '',
      tanggalLahir: '',
      file: null
    });
    setUploadedFile(null);

    // Hilangkan pesan sukses setelah 3 detik
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleReset = () => {
    setFormData({
      nama: '',
      alamat: '',
      tempatLahir: '',
      tanggalLahir: '',
      file: null
    });
    setUploadedFile(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <Link href="/" className={styles.backButton}>
          ← Kembali ke Home
        </Link>

        <h1 className={styles.title}>Form Input Data</h1>
        
        {showSuccess && (
          <div className={styles.successMessage}>
            ✓ Data berhasil disimpan!
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="nama" className={styles.label}>Nama Lengkap *</label>
            <input
              type="text"
              id="nama"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap Anda"
              className={`${styles.input} ${errors.nama ? styles.inputError : ''}`}
            />
            {errors.nama && <span className={styles.errorMessage}>{errors.nama}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="alamat" className={styles.label}>Alamat *</label>
            <textarea
              id="alamat"
              name="alamat"
              value={formData.alamat}
              onChange={handleChange}
              placeholder="Masukkan alamat lengkap Anda"
              className={`${styles.textarea} ${errors.alamat ? styles.inputError : ''}`}
              rows="3"
            />
            {errors.alamat && <span className={styles.errorMessage}>{errors.alamat}</span>}
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="tempatLahir" className={styles.label}>Tempat Lahir *</label>
              <input
                type="text"
                id="tempatLahir"
                name="tempatLahir"
                value={formData.tempatLahir}
                onChange={handleChange}
                placeholder="Masukkan tempat lahir"
                className={`${styles.input} ${errors.tempatLahir ? styles.inputError : ''}`}
              />
              {errors.tempatLahir && <span className={styles.errorMessage}>{errors.tempatLahir}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="tanggalLahir" className={styles.label}>Tanggal Lahir *</label>
              <input
                type="date"
                id="tanggalLahir"
                name="tanggalLahir"
                value={formData.tanggalLahir}
                onChange={handleChange}
                className={`${styles.input} ${errors.tanggalLahir ? styles.inputError : ''}`}
              />
              {errors.tanggalLahir && <span className={styles.errorMessage}>{errors.tanggalLahir}</span>}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="file" className={styles.label}>Upload File (Foto/PDF)</label>
            <div className={styles.fileInputWrapper}>
              <input
                type="file"
                id="file"
                name="file"
                onChange={handleFileChange}
                accept=".jpg,.jpeg,.png,.gif,.pdf"
                className={styles.fileInput}
              />
              <label htmlFor="file" className={styles.fileLabel}>
                📁 Pilih File (JPG, PNG, GIF, PDF - Max 5MB)
              </label>
            </div>
            {uploadedFile && (
              <div className={styles.fileInfo}>
                ✓ File terpilih: <strong>{uploadedFile.name}</strong> ({uploadedFile.size} KB)
              </div>
            )}
            {errors.file && <span className={styles.errorMessage}>{errors.file}</span>}
          </div>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.submitButton}>
              Simpan Data
            </button>
            <button type="button" onClick={handleReset} className={styles.resetButton}>
              Reset Form
            </button>
          </div>
        </form>

        {submittedData && (
          <div className={styles.resultCard}>
            <h2 className={styles.resultTitle}>Data yang Disimpan</h2>
            <div className={styles.resultContent}>
              <p><strong>Nama:</strong> {submittedData.nama}</p>
              <p><strong>Alamat:</strong> {submittedData.alamat}</p>
              <p><strong>Tempat Lahir:</strong> {submittedData.tempatLahir}</p>
              <p><strong>Tanggal Lahir:</strong> {new Date(submittedData.tanggalLahir).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              {submittedData.file && (
                <p><strong>File Upload:</strong> {submittedData.file.name}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
