ALTER TABLE "Basic" ADD CONSTRAINT "birthdate_min_age_16"
CHECK ("birthDate" <= CURRENT_DATE - INTERVAL '16 years');