You are working as an agent to help me with my group project. The group project is in software engineering. We are tasked with developing a full stack website using jhipster (angular frontend, Spring boot backend, postgreSQL database) We are making a societies web-app for our University. This will allow students to browse and join societies and events and take a personality quiz to determine what society would be best for them.

Here is the JDL:

entity Society {
title String required
tagline String
description TextBlob
email String required unique
logo ImageBlob
societyPicture ImageBlob
searchInfo String
website String
active Boolean
ratingAverage Float
category SocietyCategory
keywords TextBlob // TextBlob to allow multiple keywords
}
enum SocietyCategory {
ACADEMIC, SPORTS, HOBBY, POLITICAL, CAREER, IDENTITY, OTHER
}

entity SocialMediaProfile {
type SocialMediaPlatform required
url String required
}

enum SocialMediaPlatform {
DISCORD, INSTAGRAM, FACEBOOK, TWITTER, WHATSAPP, YOUTUBE, OTHER
}

entity SocietyFeedback {
comment TextBlob
rating Float required // Float for better calculations
createdDate Instant
}

entity Event {
title String required
description String
location String required
date Instant required
duration Integer required
ticketPrice BigDecimal
eventPoster ImageBlob
}

enum DeviceType {
MOBILE,
DESKTOP,
TABLET,
OTHER
}

entity Session {
startTime Instant required
endTime Instant required
browser String
ipAddress String
deviceType DeviceType
}

entity Page {
pageURL String required
title String,
}

entity TeamProUser {
userID String required
username String required unique
email String required unique
password String required
avatar ImageBlob
creationtime Instant
activated Boolean required
// normal, admin, developer (this authority only stands for global management)
authority UserAuthorityType required
}

entity SocietyMembership {
joiningTime Instant
membership Boolean
// normal, admin, owner
societyrank UserSocietyAuthorityType required
}

enum UserAuthorityType {
NORMAL, ADMIN, DEVELOPER
}

enum UserSocietyAuthorityType {
NORMAL, ADMIN, OWNER
}

entity Accessibility {
darkMode Boolean required
highContrast Boolean required
reducedMotion Boolean required
landingPage LandingPage required
language Language required
fontSize FontSize required
}

enum FontSize {
SMALL, DEFAULT, LARGE
}

enum Language {
ENGLISH, SPANISH, FRENCH, CHINESE
}

enum LandingPage {
HOME, SOCIETIES, QUIZ, ADMIN, ANALYTICS
}

entity UserPreferences {
preferredCategories String required
eventPreference String required
availableDays String required
selectionFactors String
createdAt Instant required
lastUpdatedAt Instant
}

entity Tag {
label String required
createdAt Instant required
lastUpdatedAt Instant
}

entity SearchEngine {
query TextBlob required
searchTime Instant required
matchedSociety TextBlob
matchedEvents TextBlob
}

entity TeamAdmin {
adminName String required
role UserRole required
email String required unique
createdAt Instant required
}

enum UserRole {
STUDENT, ADMIN, SUPER_ADMIN
}

// Relationships

relationship OneToMany {
Society{socialMediaProfiles} to SocialMediaProfile{society}
}

relationship OneToMany {
Society{feedbacks} to SocietyFeedback{society}
}

relationship OneToMany {
Society{events} to Event{society}
}

relationship OneToMany {
Society{pages} to Page{society}
}

relationship OneToMany {
Society{memberships} to SocietyMembership{society}
}

relationship OneToOne {
TeamProUser{accessibility} to Accessibility{user}
}

relationship OneToOne {
TeamProUser{preferences} to UserPreferences{user}
}

relationship OneToMany {
TeamProUser{sessions} to Session{user}
}

relationship OneToMany {
TeamProUser{searches} to SearchEngine{user}
}

relationship ManyToOne {
Session{page} to Page
}

relationship ManyToMany {
Society{tags} to Tag{societies}
}

relationship OneToMany {
TeamProUser{memberships} to SocietyMembership{user}
}

// New Relationship: Link Admin to TeamProUser so that an admin is associated with a specific user.
relationship OneToOne {
TeamAdmin{teamProUser} to TeamProUser
}

Here is what we are using:

git --version
git version 2.39.3 (Apple Git-146)

java --version
OpenJDK Runtime Environment Temurin-21.0.4+7 (build 21.0.4+7-LTS)
OpenJDK 64-Bit Server VM Temurin-21.0.4+7 (build 21.0.4+7-LTS, mixed mode)

node --version
v20.18.1

Angular CLI: 18.2.10

jhipster --version
8.7.3

docker --version
Docker version 27.4.0, build bde2b89

Here is the structure of our src/main/webapp/app/entities

.
├── accessibility
│ ├── accessibility.model.ts
│ ├── accessibility.routes.ts
│ ├── accessibility.test-samples.ts
│ ├── delete
│ │ ├── accessibility-delete-dialog.component.html
│ │ ├── accessibility-delete-dialog.component.spec.ts
│ │ └── accessibility-delete-dialog.component.ts
│ ├── detail
│ │ ├── accessibility-detail.component.html
│ │ ├── accessibility-detail.component.scss
│ │ ├── accessibility-detail.component.spec.ts
│ │ └── accessibility-detail.component.ts
│ ├── list
│ │ ├── accessibility.component.html
│ │ ├── accessibility.component.spec.ts
│ │ └── accessibility.component.ts
│ ├── route
│ │ ├── accessibility-routing-resolve.service.spec.ts
│ │ └── accessibility-routing-resolve.service.ts
│ ├── service
│ │ ├── accessibility.service.spec.ts
│ │ └── accessibility.service.ts
│ ├── theme-switcher.component.ts
│ ├── themes.scss
│ └── update
│ ├── accessibility-form.service.spec.ts
│ ├── accessibility-form.service.ts
│ ├── accessibility-update.component.html
│ ├── accessibility-update.component.scss
│ ├── accessibility-update.component.spec.ts
│ └── accessibility-update.component.ts
├── analytics
│ ├── analytics-tracker-wrapper
│ │ ├── analytics-tracker-wrapper.component.html
│ │ └── analytics-tracker-wrapper.component.ts
│ ├── analytics.model.ts
│ ├── analytics.routes.ts
│ ├── analytics.test-samples.ts
│ ├── detail
│ │ ├── analytics-detail.component.html
│ │ ├── analytics-detail.component.spec.ts
│ │ └── analytics-detail.component.ts
│ ├── leaderboard
│ │ ├── analytics-leadboard.component.spec.ts
│ │ ├── analytics-leaderboard.component.html
│ │ ├── analytics-leaderboard.component.scss
│ │ └── analytics-leaderboard.component.ts
│ ├── list
│ │ ├── analytics.component.html
│ │ ├── analytics.component.spec.ts
│ │ └── analytics.component.ts
│ ├── overview
│ │ ├── analytics-overview.component.html
│ │ ├── analytics-overview.component.scss
│ │ ├── analytics-overview.component.spec.ts
│ │ └── analytics-overview.component.ts
│ ├── page
│ │ ├── analytics-page.component.html
│ │ ├── analytics-page.component.scss
│ │ ├── analytics-page.component.spec.ts
│ │ └── analytics-page.component.ts
│ ├── route
│ │ ├── analytics-routing-resolve.service.spec.ts
│ │ └── analytics-routing-resolve.service.ts
│ ├── service
│ │ ├── analytics.service.spec.ts
│ │ └── analytics.service.ts
│ └── sitewide-analytics
│ ├── sitewide-analytics.component.html
│ ├── sitewide-analytics.component.scss
│ └── sitewide-analytics.component.ts
├── entity-navbar-items.ts
├── entity.routes.ts
├── enumerations
│ ├── device-type.model.ts
│ ├── font-size.model.ts
│ ├── landing-page.model.ts
│ ├── language.model.ts
│ ├── social-media-platform.model.ts
│ ├── society-category.model.ts
│ ├── user-authority-type.model.ts
│ ├── user-role.model.ts
│ └── user-society-authority-type.model.ts
├── event
│ ├── delete
│ │ ├── event-delete-dialog.component.html
│ │ ├── event-delete-dialog.component.spec.ts
│ │ └── event-delete-dialog.component.ts
│ ├── detail
│ │ ├── event-detail.component.html
│ │ ├── event-detail.component.spec.ts
│ │ └── event-detail.component.ts
│ ├── event.model.ts
│ ├── event.routes.ts
│ ├── event.test-samples.ts
│ ├── list
│ │ ├── event.component.html
│ │ ├── event.component.spec.ts
│ │ └── event.component.ts
│ ├── route
│ │ ├── event-routing-resolve.service.spec.ts
│ │ └── event-routing-resolve.service.ts
│ ├── service
│ │ ├── event.service.spec.ts
│ │ └── event.service.ts
│ └── update
│ ├── event-form.service.spec.ts
│ ├── event-form.service.ts
│ ├── event-update.component.html
│ ├── event-update.component.spec.ts
│ └── event-update.component.ts
├── page
│ ├── delete
│ │ ├── page-delete-dialog.component.html
│ │ ├── page-delete-dialog.component.spec.ts
│ │ └── page-delete-dialog.component.ts
│ ├── detail
│ │ ├── page-detail.component.html
│ │ ├── page-detail.component.spec.ts
│ │ └── page-detail.component.ts
│ ├── list
│ │ ├── page.component.html
│ │ ├── page.component.spec.ts
│ │ └── page.component.ts
│ ├── page.model.ts
│ ├── page.routes.ts
│ ├── page.test-samples.ts
│ ├── route
│ │ ├── page-routing-resolve.service.spec.ts
│ │ └── page-routing-resolve.service.ts
│ ├── service
│ │ ├── page.service.spec.ts
│ │ └── page.service.ts
│ └── update
│ ├── page-form.service.spec.ts
│ ├── page-form.service.ts
│ ├── page-update.component.html
│ ├── page-update.component.spec.ts
│ └── page-update.component.ts
├── search-engine
│ ├── delete
│ │ ├── search-engine-delete-dialog.component.html
│ │ ├── search-engine-delete-dialog.component.spec.ts
│ │ └── search-engine-delete-dialog.component.ts
│ ├── detail
│ │ ├── search-engine-detail.component.html
│ │ ├── search-engine-detail.component.spec.ts
│ │ └── search-engine-detail.component.ts
│ ├── list
│ │ ├── search-engine.component.html
│ │ ├── search-engine.component.scss
│ │ ├── search-engine.component.spec.ts
│ │ └── search-engine.component.ts
│ ├── route
│ │ ├── search-engine-routing-resolve.service.spec.ts
│ │ └── search-engine-routing-resolve.service.ts
│ ├── search-engine.model.ts
│ ├── search-engine.routes.ts
│ ├── search-engine.test-samples.ts
│ ├── service
│ │ ├── search-engine.service.spec.ts
│ │ └── search-engine.service.ts
│ └── update
│ ├── search-engine-form.service.spec.ts
│ ├── search-engine-form.service.ts
│ ├── search-engine-update.component.html
│ ├── search-engine-update.component.spec.ts
│ └── search-engine-update.component.ts
├── session
│ ├── delete
│ │ ├── session-delete-dialog.component.html
│ │ ├── session-delete-dialog.component.spec.ts
│ │ └── session-delete-dialog.component.ts
│ ├── detail
│ │ ├── session-detail.component.html
│ │ ├── session-detail.component.spec.ts
│ │ └── session-detail.component.ts
│ ├── list
│ │ ├── session.component.html
│ │ ├── session.component.spec.ts
│ │ └── session.component.ts
│ ├── route
│ │ ├── session-routing-resolve.service.spec.ts
│ │ └── session-routing-resolve.service.ts
│ ├── service
│ │ ├── session.service.spec.ts
│ │ └── session.service.ts
│ ├── session.model.ts
│ ├── session.routes.ts
│ ├── session.test-samples.ts
│ └── update
│ ├── session-form.service.spec.ts
│ ├── session-form.service.ts
│ ├── session-update.component.html
│ ├── session-update.component.spec.ts
│ └── session-update.component.ts
├── social-media-profile
│ ├── delete
│ │ ├── social-media-profile-delete-dialog.component.html
│ │ ├── social-media-profile-delete-dialog.component.spec.ts
│ │ └── social-media-profile-delete-dialog.component.ts
│ ├── detail
│ │ ├── social-media-profile-detail.component.html
│ │ ├── social-media-profile-detail.component.spec.ts
│ │ └── social-media-profile-detail.component.ts
│ ├── list
│ │ ├── social-media-profile.component.html
│ │ ├── social-media-profile.component.spec.ts
│ │ └── social-media-profile.component.ts
│ ├── route
│ │ ├── social-media-profile-routing-resolve.service.spec.ts
│ │ └── social-media-profile-routing-resolve.service.ts
│ ├── service
│ │ ├── social-media-profile.service.spec.ts
│ │ └── social-media-profile.service.ts
│ ├── social-media-profile.model.ts
│ ├── social-media-profile.routes.ts
│ ├── social-media-profile.test-samples.ts
│ └── update
│ ├── social-media-profile-form.service.spec.ts
│ ├── social-media-profile-form.service.ts
│ ├── social-media-profile-update.component.html
│ ├── social-media-profile-update.component.spec.ts
│ └── social-media-profile-update.component.ts
├── society
│ ├── delete
│ │ ├── society-delete-dialog.component.html
│ │ ├── society-delete-dialog.component.spec.ts
│ │ └── society-delete-dialog.component.ts
│ ├── detail
│ │ ├── society-detail.component.html
│ │ ├── society-detail.component.spec.ts
│ │ ├── society-detail.component.ts
│ │ ├── society-detail.main.scss
│ │ ├── society-detail.review.scss
│ │ └── society-detail.sections.scss
│ ├── list
│ │ ├── society.component.html
│ │ ├── society.component.spec.ts
│ │ └── society.component.ts
│ ├── route
│ │ ├── society-routing-resolve.service.spec.ts
│ │ └── society-routing-resolve.service.ts
│ ├── service
│ │ ├── society.service.spec.ts
│ │ └── society.service.ts
│ ├── society.model.ts
│ ├── society.routes.ts
│ ├── society.test-samples.ts
│ └── update
│ ├── society-form.service.spec.ts
│ ├── society-form.service.ts
│ ├── society-update.component.html
│ ├── society-update.component.spec.ts
│ └── society-update.component.ts
├── society-feedback
│ ├── delete
│ │ ├── society-feedback-delete-dialog.component.html
│ │ ├── society-feedback-delete-dialog.component.spec.ts
│ │ └── society-feedback-delete-dialog.component.ts
│ ├── detail
│ │ ├── society-feedback-detail.component.html
│ │ ├── society-feedback-detail.component.spec.ts
│ │ └── society-feedback-detail.component.ts
│ ├── list
│ │ ├── society-feedback.component.html
│ │ ├── society-feedback.component.spec.ts
│ │ └── society-feedback.component.ts
│ ├── route
│ │ ├── society-feedback-routing-resolve.service.spec.ts
│ │ └── society-feedback-routing-resolve.service.ts
│ ├── service
│ │ ├── society-feedback.service.spec.ts
│ │ └── society-feedback.service.ts
│ ├── society-feedback.model.ts
│ ├── society-feedback.routes.ts
│ ├── society-feedback.test-samples.ts
│ └── update
│ ├── society-feedback-form.service.spec.ts
│ ├── society-feedback-form.service.ts
│ ├── society-feedback-update.component.html
│ ├── society-feedback-update.component.spec.ts
│ └── society-feedback-update.component.ts
├── society-membership
│ ├── delete
│ │ ├── society-membership-delete-dialog.component.html
│ │ ├── society-membership-delete-dialog.component.spec.ts
│ │ └── society-membership-delete-dialog.component.ts
│ ├── detail
│ │ ├── society-membership-detail.component.html
│ │ ├── society-membership-detail.component.spec.ts
│ │ └── society-membership-detail.component.ts
│ ├── list
│ │ ├── society-membership.component.html
│ │ ├── society-membership.component.spec.ts
│ │ └── society-membership.component.ts
│ ├── route
│ │ ├── society-membership-routing-resolve.service.spec.ts
│ │ └── society-membership-routing-resolve.service.ts
│ ├── service
│ │ ├── society-membership.service.spec.ts
│ │ └── society-membership.service.ts
│ ├── society-membership.model.ts
│ ├── society-membership.routes.ts
│ ├── society-membership.test-samples.ts
│ └── update
│ ├── society-membership-form.service.spec.ts
│ ├── society-membership-form.service.ts
│ ├── society-membership-update.component.html
│ ├── society-membership-update.component.spec.ts
│ └── society-membership-update.component.ts
├── tag
│ ├── delete
│ │ ├── tag-delete-dialog.component.html
│ │ ├── tag-delete-dialog.component.spec.ts
│ │ └── tag-delete-dialog.component.ts
│ ├── detail
│ │ ├── tag-detail.component.html
│ │ ├── tag-detail.component.spec.ts
│ │ └── tag-detail.component.ts
│ ├── list
│ │ ├── tag.component.html
│ │ ├── tag.component.spec.ts
│ │ └── tag.component.ts
│ ├── route
│ │ ├── tag-routing-resolve.service.spec.ts
│ │ └── tag-routing-resolve.service.ts
│ ├── service
│ │ ├── tag.service.spec.ts
│ │ └── tag.service.ts
│ ├── tag.model.ts
│ ├── tag.routes.ts
│ ├── tag.test-samples.ts
│ └── update
│ ├── tag-form.service.spec.ts
│ ├── tag-form.service.ts
│ ├── tag-update.component.html
│ ├── tag-update.component.spec.ts
│ └── tag-update.component.ts
├── team-admin
│ ├── delete
│ │ ├── team-admin-delete-dialog.component.html
│ │ ├── team-admin-delete-dialog.component.spec.ts
│ │ └── team-admin-delete-dialog.component.ts
│ ├── detail
│ │ ├── team-admin-detail.component.html
│ │ ├── team-admin-detail.component.spec.ts
│ │ └── team-admin-detail.component.ts
│ ├── list
│ │ ├── team-admin.component.html
│ │ ├── team-admin.component.spec.ts
│ │ └── team-admin.component.ts
│ ├── route
│ │ ├── team-admin-routing-resolve.service.spec.ts
│ │ └── team-admin-routing-resolve.service.ts
│ ├── service
│ │ ├── team-admin.service.spec.ts
│ │ └── team-admin.service.ts
│ ├── team-admin.model.ts
│ ├── team-admin.routes.ts
│ ├── team-admin.test-samples.ts
│ └── update
│ ├── team-admin-form.service.spec.ts
│ ├── team-admin-form.service.ts
│ ├── team-admin-update.component.html
│ ├── team-admin-update.component.spec.ts
│ └── team-admin-update.component.ts
├── team-pro-user
│ ├── delete
│ │ ├── team-pro-user-delete-dialog.component.html
│ │ ├── team-pro-user-delete-dialog.component.spec.ts
│ │ └── team-pro-user-delete-dialog.component.ts
│ ├── detail
│ │ ├── team-pro-user-detail.component.html
│ │ ├── team-pro-user-detail.component.spec.ts
│ │ └── team-pro-user-detail.component.ts
│ ├── list
│ │ ├── team-pro-user.component.html
│ │ ├── team-pro-user.component.spec.ts
│ │ └── team-pro-user.component.ts
│ ├── route
│ │ ├── team-pro-user-routing-resolve.service.spec.ts
│ │ └── team-pro-user-routing-resolve.service.ts
│ ├── service
│ │ ├── team-pro-user.service.spec.ts
│ │ └── team-pro-user.service.ts
│ ├── team-pro-user.model.ts
│ ├── team-pro-user.routes.ts
│ ├── team-pro-user.test-samples.ts
│ └── update
│ ├── team-pro-user-form.service.spec.ts
│ ├── team-pro-user-form.service.ts
│ ├── team-pro-user-update.component.html
│ ├── team-pro-user-update.component.spec.ts
│ └── team-pro-user-update.component.ts
├── user
│ ├── service
│ │ ├── user.service.spec.ts
│ │ └── user.service.ts
│ ├── user.model.ts
│ └── user.test-samples.ts
└── user-preferences
├── delete
│ ├── user-preferences-delete-dialog.component.html
│ ├── user-preferences-delete-dialog.component.spec.ts
│ └── user-preferences-delete-dialog.component.ts
├── detail
│ ├── user-preferences-detail.component.html
│ ├── user-preferences-detail.component.spec.ts
│ └── user-preferences-detail.component.ts
├── list
│ ├── user-preferences.component.html
│ ├── user-preferences.component.spec.ts
│ └── user-preferences.component.ts
├── route
│ ├── user-preferences-routing-resolve.service.spec.ts
│ └── user-preferences-routing-resolve.service.ts
├── service
│ ├── user-preferences.service.spec.ts
│ └── user-preferences.service.ts
├── update
│ ├── user-preferences-form.service.spec.ts
│ ├── user-preferences-form.service.ts
│ ├── user-preferences-update.component.html
│ ├── user-preferences-update.component.spec.ts
│ └── user-preferences-update.component.ts
├── user-preferences.model.ts
├── user-preferences.routes.ts
└── user-preferences.test-samples.ts

Please use the structure of the webapp when asked to generate new files so it fits with the structure of our project.

Break down any code you suggest afterwards so that I fully understand the code i'll be using

I don't expect you to reply with anything here - I am just giving you context for this conversation
