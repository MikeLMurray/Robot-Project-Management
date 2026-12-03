import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    title: 'Learn the System',
    description: '2027 SystemCore, CTRE Swerve & REV Mechanisms Training',
    base: '/Robot-Project-Management/',
    vite: {
      optimizeDeps: {
        include: ['fastdom', 'mermaid']
      }
    },
    themeConfig: {
      search: { provider: 'local' },
      nav: [
        { text: '1. The System', link: '/01-the-system/' },
        { text: '2. Subsystems', link: '/02-subsystems/ctre-swerve' },
        { text: '3. Commands v3', link: '/03-software-v3/commands-v3' },
        { text: 'WPILib Docs', link: 'https://docs.wpilib.org/' },
        { text: 'Chief Delphi', link: 'https://www.chiefdelphi.com/' }
      ],
      sidebar: [
        {
          text: 'Phase 1: Learn the System',
          items: [
            { text: '1.1 The Big Picture', link: '/01-the-system/' },
            { text: '1.2 Power & CAN Topology', link: '/01-the-system/signal-and-power' }
          ]
        },
        {
          text: 'Phase 2: Hardware Ecosystems',
          items: [
            { text: '2.1 Drive: CTRE Ecosystem', link: '/02-subsystems/ctre-swerve' },
            { text: '2.2 Mechanisms: REV Ecosystem', link: '/02-subsystems/rev-mechanisms' }
          ]
        },
        {
          text: 'Phase 3: 2027 Software Architecture',
          items: [
            { text: '3.1 SystemCore & Commands v3', link: '/03-software-v3/commands-v3' }
          ]
        }
      ]
    }
  })
)