export interface College {
  id: string
  name: string
  shortName: string
  accentColor: string
  logoText: string
  location: string
}

export const colleges: College[] = [
  { id: 'skct', name: 'Sri Krishna College of Technology', shortName: 'SKCT', accentColor: '#F97316', logoText: 'SKCT', location: 'Coimbatore' },
  { id: 'skcet', name: 'Sri Krishna College of Engineering and Technology', shortName: 'SKCET', accentColor: '#8B5CF6', logoText: 'SKCET', location: 'Coimbatore' },
  { id: 'anna-university', name: 'Anna University', shortName: 'Anna Univ', accentColor: '#DC2626', logoText: 'AU', location: 'Chennai' },
  { id: 'psg-tech', name: 'PSG College of Technology', shortName: 'PSG Tech', accentColor: '#0891B2', logoText: 'PSG', location: 'Coimbatore' },
  { id: 'nit-trichy', name: 'National Institute of Technology Tiruchirappalli', shortName: 'NIT Trichy', accentColor: '#16A34A', logoText: 'NIT', location: 'Tiruchirappalli' },
  { id: 'vit-vellore', name: 'Vellore Institute of Technology', shortName: 'VIT Vellore', accentColor: '#7C3AED', logoText: 'VIT', location: 'Vellore' },
  { id: 'ceg-chennai', name: 'College of Engineering Guindy', shortName: 'CEG Chennai', accentColor: '#B45309', logoText: 'CEG', location: 'Chennai' },
  { id: 'thiagarajar', name: 'Thiagarajar College of Engineering', shortName: 'TCE', accentColor: '#0F766E', logoText: 'TCE', location: 'Madurai' },
  { id: 'kongu', name: 'Kongu Engineering College', shortName: 'KEC', accentColor: '#BE185D', logoText: 'KEC', location: 'Erode' },
  { id: 'srec', name: 'Sri Ramakrishna Engineering College', shortName: 'SREC', accentColor: '#1D4ED8', logoText: 'SREC', location: 'Coimbatore' },
]

export const getCollege = (id: string) => colleges.find(c => c.id === id)
