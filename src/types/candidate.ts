export type ApiCandidate = {
    success?:    boolean;
    statusCode?: number;
    message?:    string;
    data?:       Candidate;
}

export type Candidate = {
    id?:                 string;
    jobId?:              string;
    jobSeekerId?:        string;
    profileId?:          string;
    status?:             string;
    appliedAt?:          Date;
    createdAt?:          Date;
    updatedAt?:          Date;
    jobSeeker?:          JobSeeker;
    job?:                Job;
    profile?:            Profile;
    interviewScheduler?: InterviewScheduler;
}
export type Profile = {
    socialMedia?:    SocialMedia;
    id?:             string;
    firstName?:      string;
    lastName?:       string;
    phoneNumber?:    string;
    profileId?:      string;
    email?:          string;
    countryRegion?:  string;
    address?:        string;
    city?:           string;
    state?:          string;
    zipCode?:        string;
    JobTitle?:       string;
    jobDescription?: string;
    jobExperience?:  JobExperience[];
    education?:      Education[];
    certifications?: Certification[];
    skills?:         string[];
    languages?:      string[];
    aboutMe?:        string;
    userId?:         string;
    createdAt?:      Date;
    updatedAt?:      Date;
}
export type Certification = {
    certification_name?:   string;
    issuing_organization?: string;
    issue_date?:           null;
    expiry_date?:          null;
}

export type Education = {
    degree?:           string;
    institution_name?: string;
    major?:            string;
    startDate?:       Date;
    endDate?:         Date;
}

export type JobExperience = {
    job_title?:       string;
    company_name?:    string;
     start_date?: string;
  end_date?: string | null;
    job_description?: string;
    skills?:          string[];
    achievements?:    string[] 
}

export type SocialMedia = {
    linkedin_profile_url?:   string;
    personal_website_url?:   string;
    other_social_media?:     string;
    other_social_media_url?: string;
    github_url?:             null;
    twitter_url?:            null;
    portfolio_url?:          null;
}

export type InterviewScheduler = {
    id?:                string;
    interviewTitle?:    string;
    interviewDate?:     Date;
    interviewTime?:     string;
    interviewPlatform?: string;
    interviewLink?:     string;
    createdAt?:         Date;
    updatedAt?:         Date;
}

export type Job = {
    id?:             string;
    jobId?:          string;
    title?:          string;
    experience?:     string;
    deadline?:       Date;
    location?:       string;
    salaryType?:     string;
    salaryRange?:    string;
    skills?:         string[];
    features?:       Feature[];
    userId?:         string;
    companyId?:      string;
    jobType?:        string;
    status?:         string;
    noOfApplicants?: number;
    createdAt?:      Date;
    updatedAt?:      Date;
}

export type Feature = {
    featureTitle?: string;
    paragraph?:    string;
    point?:        string[];
}

export type JobSeeker = {
    id?:                     string;
    firstName?:              string;
    lastName?:               string;
    fullName?:               string;
    email?:                  string;
    password?:               string;
    profilePic?:             string;
    phone?:                  string;
    preferredContactMethod?: string;
    passwordChangedAt?:      null;
    roleChangedAt?:          null;
    isVerified?:             boolean;
    isResetPassword?:        boolean;
    canResetPassword?:       boolean;
    isResentOtp?:            boolean;
    role?:                   string;
    isSubscribed?:           boolean;
    companyName?:            string;
    joiningDate?:            null;
    planExpiration?:         Date;
    address?:                null;
    city?:                   null;
    zipCode?:                null;
    status?:                 string;
    subscriptionType?:       string;
    planId?:                 string;
    totalPayPerJobCount?:    number;
    createdAt?:              Date;
    updatedAt?:              Date;
}
