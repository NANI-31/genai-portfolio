import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, useGSAP)

CustomEase.create('ink', 'M0,0 C0.22,0.85 0.3,1 1,1')
CustomEase.create('sonder', 'M0,0 C0.625,0.05 0,1 1,1')
CustomEase.create('exit', 'M0,0 C0.5,0 0.75,0 1,1')

export { gsap, ScrollTrigger, CustomEase, SplitText, useGSAP }
