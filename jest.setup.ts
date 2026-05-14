import '@testing-library/jest-dom'
import { TextEncoder, TextDecoder } from 'util'

Object.assign(global, { TextDecoder, TextEncoder })

// Mock das APIs do Next.js que não existem no jsdom
global.Request = class Request {} as any
global.Response = class Response {} as any
global.Headers = class Headers {} as any