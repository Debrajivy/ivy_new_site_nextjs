"use client";
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Award, Users, BookOpen, CheckCircle, Phone, Star, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { COMPANY } from '@/lib/company-facts';
import NextBatchText from '@/components/courses/NextBatchText';
import heroPrepai from '@/assests/hero-prepai.webp';
import heroEnterpriseTeam from '@/assests/hero-enterprise-team.webp';

import { useRouter } from 'next/navigation';
import AutpPlayYoutube from '../AutoPlayYoutube';
import Link from 'next/link';
import { trackOpenAILead } from '@/lib/openaiPixel';
import { saveLeadToSheet } from '@/lib/leadSheet';

// Career counsellor line, as used elsewhere on the site ("WhatsApp or call +91 7676882222").
const COUNSELLOR_TEL = 'tel:+917676882222';
const COUNSELLOR_WHATSAPP =
  'https://wa.me/917676882222?text=' +
  encodeURIComponent('Hi, I would like to talk to a career counsellor at Ivy Professional School.');

// Phones dial the number. Laptops and desktops have no dialer, so open a WhatsApp chat instead.
const openCounsellor = (e: React.MouseEvent<HTMLAnchorElement>) => {
  const canDial = window.matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (!canDial) {
    e.preventDefault();
    window.open(COUNSELLOR_WHATSAPP, '_blank', 'noopener,noreferrer');
  }
};

const Hero = () => {

  const router = useRouter(); // ⬅️ add this inside component

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  // State to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    program: '',
    branch: '',
  });

  // State for form submission status and message
  // Hero carousel: 0 learners, 1 PrepAI, 2 enterprise. Changes only when a dot is clicked.
  const [slide, setSlide] = useState(0);
  const [submitStatus, setSubmitStatus] = useState<any>(null);
  const [submitMessage, setSubmitMessage] = useState<any>('');

  // LeadSquared API Details
  const LEAD_SQUARED_API_HOST = process.env.NEXT_PUBLIC_LEAD_SQUARED_API_HOST;
  const ACCESS_KEY = process.env.NEXT_PUBLIC_LEAD_SQUARED_ACCESS_KEY;
  const SECRET_KEY = process.env.NEXT_PUBLIC_LEAD_SQUARED_SECRET_KEY;

  const API_URL = `${LEAD_SQUARED_API_HOST}LeadManagement.svc/Lead.Capture?accessKey=${ACCESS_KEY}&secretKey=${SECRET_KEY}`;

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    setSubmitStatus('submitting');
    setSubmitMessage('Submitting your details...');

    // ✅ keep your full payload
    const payload = [
      {
        "Attribute": "EmailAddress",
        "Value": formData.email,
      },
      {
        "Attribute": "FirstName",
        "Value": formData.name,
      },
      {
        "Attribute": "Phone",
        "Value": formData.phone,
      },
      {
        "Attribute": "mx_Citywise",
        "Value": formData.city,
      },
      {
        "Attribute": "mx_Program",
        "Value": formData.program,
      },
      {
        "Attribute": "mx_What_is_Your_Nearest_Branch",
        "Value": formData.branch,
      },
      {
        "Attribute": "Source",
        "Value": "Organic Search",
      },
      {
        "Attribute": "Source",
        "Value": "Pay per Click Ads",
      }
    ];

    let crmSaved = false;
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("result is", result)

        if (result && result.Status === "Success") {
          crmSaved = true;
          setSubmitStatus('success');
          setSubmitMessage('Form submitted successfully!');
          trackOpenAILead(); // OpenAI Ads: lead confirmed by LeadSquared

          // ✅ Redirect to Thank You page after submission
          setTimeout(() => {
            router.push('/thank-you'); // unique URL for GTM conversion tracking
          }, 1500);
        } else {
          setSubmitStatus('error');
          setSubmitMessage(result.Message || 'An error occurred during submission. Please try again.');
        }
      } else {
        console.log ("respose is ", response);
        setSubmitStatus('error');
        setSubmitMessage(`Failed to submit form. Server responded with status: ${response.status}`);
      }
    } catch (error) {
      console.error("Network or JavaScript error during form submission:", error);
      setSubmitStatus('error');
      setSubmitMessage('An error occurred. Please check your internet connection and try again.');
    } finally {
      // Copy every submission to the leads Google Sheet, even if LeadSquared failed.
      saveLeadToSheet({
        form: 'Home page',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        crmSaved,
      });
    }
  };
  const slides = ["Courses for learners", "PrepAI for hiring teams", "Training for enterprise teams"];

  return (
    <section
      className="relative bg-white py-8 md:py-12"
      aria-roledescription="carousel"
      aria-label="Ivy Professional School highlights"
    >
      <div className="container mx-auto px-4">
        {/* All three slides stay in the HTML (only hidden with CSS) so crawlers read them. No auto-slide. */}

        {/* Slide 1: learners. Heading, video and form unchanged. */}
        <div
          id="hero-slide-1"
          role="group"
          aria-roledescription="slide"
          aria-label={`1 of 3: ${slides[0]}`}
          className={slide === 0 ? "block" : "hidden"}
        >
          {/* Centered Heading */}
          <div className="w-full text-center mb-6 md:mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              <span className="text-[#009fda]">Data Science & AI</span> Courses in India
            </h1>
            <p className="mt-3 text-lg md:text-2xl font-semibold">
              <span className="text-[#0b5394]">Learn today.</span>{" "}
              <span className="bg-gradient-to-r from-[#1a98cb] to-[#0b5394] bg-clip-text text-transparent">Lead with</span>{" "}
              <span className="ai-colour-blink font-extrabold text-[#0b5394]">AI</span>{" "}
              <span className="bg-gradient-to-r from-[#1a98cb] to-[#0b5394] bg-clip-text text-transparent">tomorrow.</span>
            </p>
            <span className="mx-auto mt-3 block h-1 w-16 rounded-full bg-[#f7a61b]" aria-hidden="true" />
          </div>

          <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-8">
            {/* Left Column - Video and Content */}
            <div className="w-full lg:w-1/2 flex flex-col">
              {/* YouTube Video */}
              <AutpPlayYoutube
                id="3uHQEQ65yJM"
                title="Ivy Professional School Video"
                className="rounded-xl shadow-lg w-full"
                aspect={16 / 9}
                delay={1200}
              />

              <h2 className="mt-6 text-xl md:text-2xl font-bold text-gray-900">
                Learn AI and Data Science. <span className="text-[#1a98cb]">Build a Career.</span>
              </h2>

              {/* Stats (figures from company-facts) */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <Users className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">{COMPANY.alumniLabel}</div>
                    <div className="text-xs text-gray-500">Alumni</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <Award className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">{COMPANY.placementPctLabel}</div>
                    <div className="text-xs text-gray-500">Placement</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <TrendingUp className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">{COMPANY.avgSalaryHikeLabel}</div>
                    <div className="text-xs text-gray-500">Average salary hike</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-2">
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <Award className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">1:1</div>
                    <div className="text-xs text-gray-500"> Doubt Resolution </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <Users className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">30 min.</div>
                    <div className="text-xs text-gray-500">Practice Classes</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">
                  <Users className="text-primary" size={18} />
                  <div>
                    <div className="font-bold text-md">100% </div>
                    <div className="text-xs text-gray-500">Recordings for Lifetime</div>
                  </div>
                </div>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-sm text-gray-600">
                <Star className="text-[#f7a61b]" size={16} fill="#f7a61b" aria-hidden="true" />
                Rated {COMPANY.googleRating}/5 on Google by {COMPANY.googleReviewsLabel} learners
              </p>

              {/* Description - Hidden on mobile, shown on desktop */}
              <div className="hidden lg:block mt-4">
                <p className="text-sm md:text-base text-gray-700">
                  Build job-ready skills with Ivy Pro&apos;s
                  <Link
                    href="/verify-certificate"
                    className="font-bold"
                    style={{ color: '#013a81' }}
                  >
                    &nbsp;courses certified with NASSCOM and IBM
                  </Link>
                  , {COMPANY.recognition.replace(/^R/, "r")}, and built to National Occupation Standards.
                </p>
                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-3 mt-5">
                  <Link
                    href="/courses"
                    className="flex items-center gap-2 px-5 py-3 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 text-sm"
                    style={{ background: 'linear-gradient(135deg, #013a81 0%, #01509e 100%)' }}
                  >
                    <BookOpen size={17} />
                    Explore Courses
                  </Link>
                  <a
                    href={COUNSELLOR_TEL}
                    onClick={openCounsellor}
                    aria-label="Talk to a career counsellor: call or WhatsApp +91 7676882222"
                    className="flex items-center gap-2 px-5 py-3 font-semibold rounded-xl border-2 border-[#0b5394] text-[#0b5394] transition-all duration-200 hover:bg-[#0b5394] hover:text-white text-sm"
                  >
                    <Phone size={17} />
                    Talk to a Career Counsellor
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="w-full lg:w-1/2 flex">
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 w-full h-full flex flex-col">
                <div className="text-center mb-6">
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    Join Two Classes for <span className="text-[#1a98cb]">No Cost</span>
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base">
                    Learn with Experts & Industry Leaders from IIT & IIM
                  </p>
                </div>

                <form className="space-y-4 flex-grow" onSubmit={handleSubmit}>
                  <div>
                    <input aria-label="Full name"
                      type="text"
                      placeholder="Enter your Name*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base"
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <input aria-label="Email address"
                      type="email"
                      placeholder="Enter your Email*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <input aria-label="Phone number"
                      type="tel"
                      placeholder="Enter your phone*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <select aria-label="City"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base text-gray-700"
                      required
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                    >
                      <option value="" disabled className="text-gray-400">Select your city*</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Pune">Pune</option>
                      {/* <option value="Hyderabad">Hyderabad</option> */}
                      <option value="Chennai">Chennai</option>
                    </select>
                  </div>
                  {/* <div>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base text-gray-700"
                      required
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                    >
                      <option value="" disabled className="text-gray-400">What is your nearest branch?*</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Pune">Pune</option>
                    </select>
                  </div> */}
                  {/* <div>
                    <select
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm md:text-base text-gray-700"
                      required
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                    >
                      <option value="" disabled className="text-gray-400">Select program*</option>
                      <option value="Business Analytics Program">Business Analytics Program</option>
                      <option value="Executive Data Science Course with IIT Guwahati">Executive Data Science Course with IIT Guwahati</option>
                      <option value="Executive Data Engineering Course with IIT Guwahati">Executive Data Engineering Course with IIT Guwahati</option>
                      <option value="Data Science with ML & AI Course (Nasscom)">Data Science with ML & AI Course (Nasscom)</option>
                      <option value="Gen AI Foundation Program">Gen AI Foundation Program</option>
                      <option value="Data Analytics with Visualization Program">Data Analytics with Visualization Program</option>
                      <option value="Cloud Data Engineering Program">Cloud Data Engineering Program </option>
                      <option value="Executive Gen AI Course with IIT Guwahati">Executive Gen AI Course with IIT Guwahati</option>
                    </select>
                  </div> */}

                  <div style={{ marginTop: 30 }} className="mt-auto pt-4">
                    <Button
                      type="submit"
                      className="w-full py-3 text-white font-medium"
                      style={{ backgroundColor: '#013a81' }}
                      disabled={submitStatus === 'submitting'}
                    >
                      {submitStatus === 'submitting' ? 'Applying...' : 'Book Demo Classes'}
                    </Button>

                    {submitMessage && (
                      <p className={`text-center mt-2 text-sm ${submitStatus === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        {submitMessage}
                      </p>
                    )}

                    <div style={{ marginTop: 10 }} className="flex flex-wrap items-center justify-center gap-1 pt-2 text-sm">
                        <NextBatchText />
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        <span className="text-red-600 font-medium">Limited seats left!</span>
                      </div>
                    </div>
                    {/* <div className="flex flex-col items-center mt-5 text-center" style={{ marginTop: -20 }}>
                      <div className="flex flex-col items-center mt-5 text-center">
                        <div className="bg-white shadow-md rounded-xl px-6 py-3 flex flex-wrap items-center justify-center text-[11px] sm:text-xs md:text-sm font-bold text-gray-800 gap-2 sm:gap-3">

                          <span style={{ color: '#013a81' }}>Dedicated Teaching Assistants for 1:1 doubt resolution.|</span>
                          <span style={{ color: '#013a81' }}>30-min practice classes before and after main sessions.|</span>
                          <span style={{ color: '#013a81' }}>Hybrid learning model with lifetime access to recordings.|</span>
                          <span style={{ color: '#013a81' }}>PrepAI career copilot: resume builder, mock interviews, recruiter connects.|</span>
                          <span style={{ color: '#013a81' }}>Active community groups on WhatsApp for peer and mentor interaction.|</span>
                          <span style={{ color: '#013a81' }}>Flexible payment plans with no-cost EMI and 4-month installments.|</span>
                        </div>
                      </div>


                    </div> */}









                  </div>
                </form>
              </div>
            </div>

            {/* Description - Shown only on mobile after the form */}
            <div className="lg:hidden w-full mt-6">
              <p className="text-sm md:text-base text-gray-700">
                Build job-ready skills with Ivy Pro&apos;s courses certified with NASSCOM and IBM, {COMPANY.recognition.replace(/^R/, "r")}, and built to National Occupation Standards.
              </p>
              {/* Mobile CTA Buttons */}
              <div className="flex gap-3 mt-4">
                <Link
                  href="/courses"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-white font-semibold rounded-xl shadow-md text-sm transition-all hover:-translate-y-0.5"
                  style={{ background: 'linear-gradient(135deg, #013a81 0%, #01509e 100%)' }}
                >
                  <BookOpen size={16} />
                  Explore Courses
                </Link>
                <a
                  href={COUNSELLOR_TEL}
                  onClick={openCounsellor}
                  aria-label="Talk to a career counsellor: call or WhatsApp +91 7676882222"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-semibold rounded-xl border-2 border-[#0b5394] text-[#0b5394] text-sm"
                >
                  <Phone size={16} />
                  Talk to a Counsellor
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Slide 2: PrepAI */}
        <div
          id="hero-slide-2"
          role="group"
          aria-roledescription="slide"
          aria-label={`2 of 3: ${slides[1]}`}
          className={slide === 1 ? "block" : "hidden"}
        >
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12 min-h-[480px]">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                <span className="text-[#1a98cb]">PrepAI:</span> The AI Platform for Hiring Teams
              </h2>
              <p className="mt-5 text-base md:text-lg text-gray-700 max-w-xl">
                From screening candidates to running interviews and assessments, PrepAI helps HR teams hire faster with less manual work. Built by the team behind Ivy Professional School.
              </p>
              <a
                href="https://prepai.ivyproschool.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #013a81 0%, #01509e 100%)' }}
              >
                Explore PrepAI
                <ArrowRight size={18} />
              </a>
            </div>
            <div className="w-full lg:w-1/2">
              <Image
                src={heroPrepai}
                alt="Learner using PrepAI on her phone, with interview practice and a 6-week career roadmap"
                className="w-full h-auto rounded-2xl"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>

        {/* Slide 3: Enterprise */}
        <div
          id="hero-slide-3"
          role="group"
          aria-roledescription="slide"
          aria-label={`3 of 3: ${slides[2]}`}
          className={slide === 2 ? "block" : "hidden"}
        >
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12 min-h-[480px]">
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Build <span className="text-[#1a98cb]">AI-Ready</span> Teams Across Your Organisation
              </h2>
              <p className="mt-4 text-base md:text-lg text-gray-700 max-w-xl">
                Practical AI training for your teams, taught by {COMPANY.trainersLabel} trainers and backed by {COMPANY.yearsLabel} of experience.
              </p>
              <ul className="mt-6 space-y-3 text-base md:text-lg text-gray-700">
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-[#1a98cb] shrink-0" size={20} aria-hidden="true" />
                  <span><strong className="text-gray-900">{COMPANY.yearsLabel}</strong> training professionals since {COMPANY.foundingYear}</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-[#1a98cb] shrink-0" size={20} aria-hidden="true" />
                  <span><strong className="text-gray-900">{COMPANY.trainersLabel}</strong> trainers</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-[#1a98cb] shrink-0" size={20} aria-hidden="true" />
                  <span><strong className="text-gray-900">{COMPANY.hiringCompaniesLabel}</strong> hiring companies</span>
                </li>
              </ul>
              <p className="mt-4 flex items-center gap-1.5 text-sm text-gray-600">
                <ShieldCheck className="text-[#0b5394]" size={16} aria-hidden="true" />
                {COMPANY.recognition}
              </p>
              <Link
                href="/enterprise"
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg, #013a81 0%, #01509e 100%)' }}
              >
                Talk to Our Enterprise Team
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="w-full lg:w-1/2">
              <Image
                src={heroEnterpriseTeam}
                alt="Team of professionals discussing work around a laptop"
                className="w-full h-auto rounded-2xl object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>

        {/* Dots: manual navigation only */}
        <div className="mt-8 flex justify-center gap-3">
          {slides.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Show slide ${i + 1} of 3: ${label}`}
              aria-controls={`hero-slide-${i + 1}`}
              aria-current={slide === i ? "true" : undefined}
              className={`h-3 rounded-full transition-all duration-300 ${slide === i ? "w-8 bg-[#0b5394]" : "w-3 bg-gray-300 hover:bg-[#1a98cb]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
