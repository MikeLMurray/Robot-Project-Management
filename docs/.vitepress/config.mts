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
    mermaid: {
      themeVariables: {
        fontSize: '18px'
      }
    },
    themeConfig: {
      logo: '/images/1038-LOGO-wings.png',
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
            { text: '1.2 Power & CAN Topology', link: '/01-the-system/signal-and-power' },
            { text: '1.3 End-to-End Control Loop', link: '/01-the-system/control-loop' },
            { text: '1.4 System-Level Troubleshooting', link: '/01-the-system/troubleshooting' }
          ]
        },
        {
          text: 'Phase 2: Hardware Ecosystems',
          items: [
            { text: '2.1 Drive: CTRE Ecosystem', link: '/02-subsystems/ctre-swerve' },
            { text: '2.2 Mechanisms: REV Ecosystem', link: '/02-subsystems/rev-mechanisms' },
            { text: '2.3 Sensors & Feedback', link: '/02-subsystems/sensors-and-feedback' }
          ]
        },
        {
          text: 'Phase 3: 2027 Software Architecture',
          items: [
            { text: '3.1 SystemCore & Commands v3', link: '/03-software-v3/commands-v3' },
            { text: '3.2 Robot Lifecycle & Modes', link: '/03-software-v3/robot-lifecycle' }
          ]
        }
      ]
    }
  })
)