import ChatWidget from '@/components/ChatWidget/ChatWidget'
import { ChatWidgetProp } from '@/components/ChatWidget/store/constant'

const HomePage = () => {
  const chatWidget: ChatWidgetProp = {
    position: 'bottom-right',
    color: "#808000",
    name: "Customer Service"
  }
  return (
    <div>
      <h1>HomePage</h1>
      <div>
        <ChatWidget {...chatWidget} />
      </div>
    </div>
  )
}

export default HomePage