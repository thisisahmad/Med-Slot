import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AdminContext } from '../../context/AdminContext'

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [experience, setExperience] = useState('1 Year')
  const [fees, setFees] = useState('')
  const [about, setAbout] = useState('')
  const [speciality, setSpeciality] = useState('General physician')
  const [degree, setDegree] = useState('')
  const [address1, setAddress1] = useState('')
  const [address2, setAddress2] = useState('')

  const { backendUrl, aToken } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (!docImg) {
        return toast.error('Image Not Selected');
      }

      const formData = new FormData();
      formData.append('image', docImg);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('password', password);
      formData.append('experience', experience);
      formData.append('fees', Number(fees));
      formData.append('about', about);
      formData.append('speciality', speciality);
      formData.append('degree', degree);
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));

      formData.forEach((value, key) => {
        console.log(`${key}: ${value}`);
      });

      const response = await axios.post(`${backendUrl}/api/admin/add-doctor`, formData, {
        headers: { aToken }
      })
      const data = response.data;
      if (data.success) {
        toast.success(data.message)
        setDocImg(false)
        setName('')
        setPassword('')
        setEmail('')
        setAddress1('')
        setAddress2('')
        setDegree('')
        setAbout('')
        setFees('')
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      console.error(error);
    }
  }

  const labelClass = "text-body-sm text-neutral-600 mb-1 block"

  return (
    <form onSubmit={onSubmitHandler} className="flex-1 p-5 md:p-8 max-w-4xl">
      <h1 className="text-h3 text-neutral-800 mb-6">Add Doctor</h1>

      <div className="card p-6 md:p-8 max-h-[80vh] overflow-y-auto">
        {/* Photo upload */}
        <div className="flex items-center gap-5 mb-8 pb-8 border-b border-neutral-100">
          <label htmlFor="doc-img" className="cursor-pointer group">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-primary-50 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
              <img
                className="w-full h-full object-cover"
                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                alt=""
              />
            </div>
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <div>
            <p className="text-body-sm font-medium text-neutral-800">Doctor photo</p>
            <p className="text-small text-neutral-500">Upload a professional headshot</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Full name</label>
              <input onChange={e => setName(e.target.value)} value={name} className="input-field" type="text" placeholder="Dr. John Smith" required />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input onChange={e => setEmail(e.target.value)} value={email} className="input-field" type="email" placeholder="doctor@example.com" required />
            </div>
            <div>
              <label className={labelClass}>Password</label>
              <input onChange={e => setPassword(e.target.value)} value={password} className="input-field" type="password" placeholder="Min. 8 characters" required />
            </div>
            <div>
              <label className={labelClass}>Experience</label>
              <select onChange={e => setExperience(e.target.value)} value={experience} className="input-field">
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Years</option>
                <option value="3 Year">3 Years</option>
                <option value="4 Year">4 Years</option>
                <option value="5 Year">5 Years</option>
                <option value="6 Year">6 Years</option>
                <option value="8 Year">8 Years</option>
                <option value="9 Year">9 Years</option>
                <option value="10 Year">10+ Years</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Consultation fees</label>
              <input onChange={e => setFees(e.target.value)} value={fees} className="input-field" type="number" placeholder="500" required />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>Speciality</label>
              <select onChange={e => setSpeciality(e.target.value)} value={speciality} className="input-field">
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Degree</label>
              <input onChange={e => setDegree(e.target.value)} value={degree} className="input-field" type="text" placeholder="MBBS, MD" required />
            </div>
            <div>
              <label className={labelClass}>Address line 1</label>
              <input onChange={e => setAddress1(e.target.value)} value={address1} className="input-field" type="text" placeholder="Street address" required />
            </div>
            <div>
              <label className={labelClass}>Address line 2</label>
              <input onChange={e => setAddress2(e.target.value)} value={address2} className="input-field" type="text" placeholder="City, state" required />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <label className={labelClass}>About doctor</label>
          <textarea
            onChange={e => setAbout(e.target.value)}
            value={about}
            className="input-field resize-none"
            rows={5}
            placeholder="Brief bio and areas of expertise..."
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="btn-primary mt-6 px-10"
        >
          Add doctor
        </motion.button>
      </div>
    </form>
  )
}

export default AddDoctor
