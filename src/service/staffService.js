import { supabase } from '../global/supabase'

export const getStaff = async() => {
    const {data, error} = await supabase
    .from('tbl_staff')
    .select()
    return data
  }

export const deleteStaff = async(id) => {
    if (window.confirm ("Are you sur want to delete the staff..?"))
    {
      const {data:staffdata, error:stafferror} = await supabase
      .from('tbl_staff')
      .delete()
      .eq('id',id)
      const { data, error } = await supabase.auth.admin.deleteUser(id)
      return data
    }
  }

export const getstaffprofile = async() => {
  const {data, error} = await supabase
  .from('tbl_staff')
  .select()
  .eq('id',sessionStorage.getItem('sid'))
  return data
}