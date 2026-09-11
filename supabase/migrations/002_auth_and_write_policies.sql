-- Production-backend additions for authenticated app writes.
-- Apply after 001_initial_schema.sql.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, full_name)
  values (
    new.id,
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'patient'::public.user_role),
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, 'User'), '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create policy "sensor-patient-insert" on public.sensor_readings
for insert with check (patient_id = auth.uid());

create policy "baseline-patient-all" on public.health_baselines
for insert with check (patient_id = auth.uid());
create policy "baseline-patient-update" on public.health_baselines
for update using (patient_id = auth.uid()) with check (patient_id = auth.uid());

create policy "score-patient-insert" on public.wellness_scores
for insert with check (patient_id = auth.uid());

create policy "alerts-patient-insert-demo" on public.alerts
for insert with check (patient_id = auth.uid());

-- Doctors can create appointments for actively linked patients as well.
create policy "appointments-doctor-create-linked" on public.appointments
for insert with check (
  doctor_id = auth.uid()
  and public.has_active_doctor_relationship(patient_id)
);

-- Doctors can update alerts for actively linked patients; patients may not mark
-- clinician review on their own.
