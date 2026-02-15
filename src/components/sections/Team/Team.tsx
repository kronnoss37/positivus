import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import TeamCard, {
  type TeamCardProps as TeamCardType,
} from '@/components/sections/TeamCard'

import teamImages from '@/assets/images/team'
import './Team.scss'

const Team = () => {
  const teamCards: TeamCardType[] = [
    {
      id: 1,
      header: {
        imageSrc: teamImages.image_1,
        fullname: 'John Smith',
        post: 'CEO and Founder',
        linkedinLink: '/',
      },
      description:
        '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
    },
    {
      id: 2,
      header: {
        imageSrc: teamImages.image_2,
        fullname: 'Jane Doe',
        post: 'Director of Operations',
        linkedinLink: '/',
      },
      description:
        '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
    },
    {
      id: 3,
      header: {
        imageSrc: teamImages.image_3,
        fullname: 'Michael Brown',
        post: 'Senior SEO Specialist',
        linkedinLink: '/',
      },
      description:
        '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
    },
    {
      id: 4,
      header: {
        imageSrc: teamImages.image_4,
        fullname: 'Emily Johnson',
        post: 'PPC Manager',
        linkedinLink: '/',
      },
      description:
        '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
    },
    {
      id: 5,
      header: {
        imageSrc: teamImages.image_5,
        fullname: 'Brian Williams',
        post: 'Social Media Specialist',
        linkedinLink: '/',
      },
      description:
        '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
    },
    {
      id: 6,
      header: {
        imageSrc: teamImages.image_6,
        fullname: 'Sarah Kim',
        post: 'Content Creator',
        linkedinLink: '/',
      },
      description:
        '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries',
    },
  ]

  const teamData = {
    title: 'Team',
    description:
      'Meet the skilled and experienced team behind our\n successful digital marketing strategies',
  }

  return (
    <Section {...teamData}>
      <div className="team">
        <ul className="team__list">
          {teamCards.map((teamCard) => (
            <li key={teamCard.id} className="team__item">
              <TeamCard {...teamCard} />
            </li>
          ))}
        </ul>
        <Button className="team__button">See all team</Button>
      </div>
    </Section>
  )
}

export default Team
